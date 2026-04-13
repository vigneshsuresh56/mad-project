import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import ReservationTypes "../types/reservation";
import ParkingTypes "../types/parking";
import AuditTypes "../types/audit";
import ReservationLib "../lib/reservation";
import ParkingLib "../lib/parking";
import AuditLib "../lib/audit";
import RateLimit "../lib/ratelimit";

mixin (
  accessControlState : AccessControl.AccessControlState,
  spots              : List.List<ParkingTypes.ParkingSpotInternal>,
  reservations       : List.List<ReservationTypes.ReservationInternal>,
  auditEntries       : List.List<AuditTypes.AuditEntry>,
  rateLimits         : Map.Map<Common.UserId, Common.RateLimitEntry>,
  nextReservationId  : Common.Counter,
  nextAuditId        : Common.Counter,
) {
  /// Authenticated user — create a reservation (rate-limited)
  public shared ({ caller }) func createReservation(req : ReservationTypes.CreateReservationRequest) : async ReservationTypes.Reservation {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: authentication required");
    };
    let now = Time.now();
    RateLimit.checkAndIncrement(rateLimits, caller, RateLimit.MAX_CALLS_BOOKING, now);

    let spot = switch (ParkingLib.getInternalById(spots, req.spotId)) {
      case (?s) s;
      case null Runtime.trap("Spot not found");
    };
    if (not spot.isActive) {
      Runtime.trap("Spot is not active");
    };

    let durationNs : Common.Timestamp = req.durationHours.toInt() * 3_600_000_000_000;
    let endTime    = req.startTime + durationNs;

    if (ReservationLib.hasConflict(reservations, req.spotId, req.startTime, endTime)) {
      Runtime.trap("Spot already booked for the requested time window");
    };

    let r = ReservationLib.create(reservations, nextReservationId.val, caller, spot, req, now);
    nextReservationId.val += 1;
    nextAuditId.val := AuditLib.log(
      auditEntries, nextAuditId.val, caller,
      #reservationCreated { reservationId = r.id; spotId = r.spotId },
      now,
    );
    ReservationLib.toPublic(r);
  };

  /// Authenticated user — confirm a reservation after payment
  public shared ({ caller }) func confirmReservation(reservationId : Common.ReservationId, stripePaymentIntentId : Text) : async ReservationTypes.Reservation {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: authentication required");
    };
    let r = switch (ReservationLib.getById(reservations, reservationId)) {
      case (?r) r;
      case null Runtime.trap("Reservation not found");
    };
    if (not Principal.equal(r.userId, caller) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: can only confirm your own reservations");
    };
    switch (r.status) {
      case (#pending) {};
      case _ Runtime.trap("Only pending reservations can be confirmed");
    };
    let now = Time.now();
    ReservationLib.confirm(r, stripePaymentIntentId, now);
    nextAuditId.val := AuditLib.log(
      auditEntries, nextAuditId.val, caller,
      #reservationConfirmed { reservationId = r.id },
      now,
    );
    ReservationLib.toPublic(r);
  };

  /// Authenticated user — cancel own reservation (Admin can cancel any)
  public shared ({ caller }) func cancelReservation(reservationId : Common.ReservationId) : async ReservationTypes.Reservation {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: authentication required");
    };
    let r = switch (ReservationLib.getById(reservations, reservationId)) {
      case (?r) r;
      case null Runtime.trap("Reservation not found");
    };
    if (not Principal.equal(r.userId, caller) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: can only cancel your own reservations");
    };
    switch (r.status) {
      case (#pending)   {};
      case (#confirmed) {};
      case _ Runtime.trap("Only pending or confirmed reservations can be cancelled");
    };
    let now = Time.now();
    if (r.startTime <= now) {
      Runtime.trap("Cannot cancel a reservation that has already started");
    };
    ReservationLib.cancel(r, now);
    nextAuditId.val := AuditLib.log(
      auditEntries, nextAuditId.val, caller,
      #reservationCancelled { reservationId = r.id },
      now,
    );
    ReservationLib.toPublic(r);
  };

  /// Authenticated user — list own reservations
  public query ({ caller }) func getUserReservations() : async [ReservationTypes.Reservation] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: authentication required");
    };
    ReservationLib.getByUser(reservations, caller);
  };

  /// Partner/Admin — list bookings for a specific spot they own
  public shared ({ caller }) func getPartnerBookings(spotId : Common.SpotId) : async [ReservationTypes.Reservation] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: authentication required");
    };
    let spot = switch (ParkingLib.getInternalById(spots, spotId)) {
      case (?s) s;
      case null Runtime.trap("Spot not found");
    };
    if (not Principal.equal(spot.ownerId, caller) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: can only view bookings for your own spots");
    };
    ReservationLib.getBySpot(reservations, spotId);
  };
};
