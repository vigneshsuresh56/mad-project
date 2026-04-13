import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import ParkingTypes "../types/parking";
import AuditTypes "../types/audit";
import ParkingLib "../lib/parking";
import AuditLib "../lib/audit";
import RateLimit "../lib/ratelimit";

mixin (
  accessControlState : AccessControl.AccessControlState,
  spots              : List.List<ParkingTypes.ParkingSpotInternal>,
  auditEntries       : List.List<AuditTypes.AuditEntry>,
  rateLimits         : Map.Map<Common.UserId, Common.RateLimitEntry>,
  nextSpotId         : Common.Counter,
  nextAuditId        : Common.Counter,
) {
  /// Public — find spots by filters (rate-limited, shared to support rate limit map mutation)
  public shared ({ caller }) func searchSpots(req : ParkingTypes.SearchSpotsRequest) : async [ParkingTypes.ParkingSpot] {
    RateLimit.checkAndIncrement(rateLimits, caller, RateLimit.MAX_CALLS_SEARCH, Time.now());
    ParkingLib.search(spots, req);
  };

  /// Public query — get a single spot by id
  public query func getSpot(id : Common.SpotId) : async ?ParkingTypes.ParkingSpot {
    ParkingLib.getById(spots, id);
  };

  /// Partner/Admin — create a new parking spot
  public shared ({ caller }) func createSpot(req : ParkingTypes.CreateSpotRequest) : async ParkingTypes.ParkingSpot {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: authentication required");
    };
    let role = AccessControl.getUserRole(accessControlState, caller);
    switch (role) {
      case (#admin) {};
      case (#user) {
        // Only partners (custom role managed by admin) or admins may create spots.
        // Since caffeineai-authorization has admin/user/guest, we treat #user as partner-eligible
        // when the admin grants them that via assignUserRole → but to keep it simple here,
        // any authenticated non-guest user can act as a partner (admin assigns #user role).
      };
      case (#guest) {
        Runtime.trap("Unauthorized: Partner or Admin role required to create spots");
      };
    };
    let now  = Time.now();
    let spot = ParkingLib.create(spots, nextSpotId.val, caller, req, now);
    nextSpotId.val += 1;
    nextAuditId.val := AuditLib.log(auditEntries, nextAuditId.val, caller, #spotCreated { spotId = spot.id }, now);
    ParkingLib.toPublic(spot);
  };

  /// Partner/Admin — update own parking spot
  public shared ({ caller }) func updateSpot(req : ParkingTypes.UpdateSpotRequest) : async ParkingTypes.ParkingSpot {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: authentication required");
    };
    let spot = switch (ParkingLib.getInternalById(spots, req.id)) {
      case (?s) s;
      case null Runtime.trap("Spot not found");
    };
    if (not Principal.equal(spot.ownerId, caller) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: can only update your own spots");
    };
    let now = Time.now();
    ParkingLib.update(spot, req, now);
    nextAuditId.val := AuditLib.log(auditEntries, nextAuditId.val, caller, #spotUpdated { spotId = spot.id }, now);
    ParkingLib.toPublic(spot);
  };

  /// Partner/Admin — toggle active status of own parking spot
  public shared ({ caller }) func toggleSpotActive(spotId : Common.SpotId) : async ParkingTypes.ParkingSpot {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: authentication required");
    };
    let spot = switch (ParkingLib.getInternalById(spots, spotId)) {
      case (?s) s;
      case null Runtime.trap("Spot not found");
    };
    if (not Principal.equal(spot.ownerId, caller) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: can only toggle your own spots");
    };
    let now = Time.now();
    spot.isActive  := not spot.isActive;
    spot.updatedAt := now;
    nextAuditId.val := AuditLib.log(auditEntries, nextAuditId.val, caller, #spotToggled { spotId = spot.id; isActive = spot.isActive }, now);
    ParkingLib.toPublic(spot);
  };

  /// Partner/Admin — list own spots
  public query ({ caller }) func getMySpots() : async [ParkingTypes.ParkingSpot] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: authentication required");
    };
    spots
      .filter(func(s) { Principal.equal(s.ownerId, caller) })
      .map<ParkingTypes.ParkingSpotInternal, ParkingTypes.ParkingSpot>(ParkingLib.toPublic)
      .toArray();
  };
};
