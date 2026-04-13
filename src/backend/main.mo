import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Common "types/common";
import ParkingTypes "types/parking";
import ReservationTypes "types/reservation";
import AuditTypes "types/audit";
import ParkingLib "lib/parking";
import ParkingMixin "mixins/parking-api";
import ReservationMixin "mixins/reservation-api";
import AdminMixin "mixins/admin-api";

actor {
  // ── Authorization ─────────────────────────────────────────────────────────
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ── Domain state ──────────────────────────────────────────────────────────
  let spots        = List.empty<ParkingTypes.ParkingSpotInternal>();
  let reservations = List.empty<ReservationTypes.ReservationInternal>();
  let auditEntries = List.empty<AuditTypes.AuditEntry>();
  let rateLimits   = Map.empty<Common.UserId, Common.RateLimitEntry>();

  let nextSpotId        = Common.counter(1);
  let nextReservationId = Common.counter(1);
  let nextAuditId       = Common.counter(1);

  // ── Sample data seeding (runs once on first deploy) ───────────────────────
  if (ParkingLib.needsSeed(spots)) {
    ParkingLib.seedSampleSpots(spots, nextSpotId.val, Principal.fromText("aaaaa-aa"), Time.now());
    nextSpotId.val += 15;
  };

  // ── Mixins ────────────────────────────────────────────────────────────────
  include ParkingMixin(accessControlState, spots, auditEntries, rateLimits, nextSpotId, nextAuditId);
  include ReservationMixin(accessControlState, spots, reservations, auditEntries, rateLimits, nextReservationId, nextAuditId);
  include AdminMixin(accessControlState, auditEntries, nextAuditId);
};
