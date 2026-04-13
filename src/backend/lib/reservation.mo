import List "mo:core/List";
import Common "../types/common";
import ReservationTypes "../types/reservation";
import ParkingTypes "../types/parking";

module {
  public func toPublic(r : ReservationTypes.ReservationInternal) : ReservationTypes.Reservation {
    {
      id                   = r.id;
      userId               = r.userId;
      spotId               = r.spotId;
      startTime            = r.startTime;
      endTime              = r.endTime;
      totalPrice           = r.totalPrice;
      status               = r.status;
      stripePaymentIntentId = r.stripePaymentIntentId;
      createdAt            = r.createdAt;
      updatedAt            = r.updatedAt;
    };
  };

  public func create(
    reservations : List.List<ReservationTypes.ReservationInternal>,
    nextId       : Nat,
    userId       : Common.UserId,
    spot         : ParkingTypes.ParkingSpotInternal,
    req          : ReservationTypes.CreateReservationRequest,
    now          : Common.Timestamp,
  ) : ReservationTypes.ReservationInternal {
    let durationNs : Common.Timestamp = req.durationHours.toInt() * 3_600_000_000_000;
    let endTime    = req.startTime + durationNs;
    let totalPrice = spot.pricePerHour * req.durationHours.toFloat();
    let r : ReservationTypes.ReservationInternal = {
      id                    = nextId;
      userId                = userId;
      spotId                = spot.id;
      startTime             = req.startTime;
      endTime               = endTime;
      totalPrice            = totalPrice;
      var status            = #pending;
      var stripePaymentIntentId = null;
      createdAt             = now;
      var updatedAt         = now;
    };
    reservations.add(r);
    r;
  };

  public func confirm(
    reservation          : ReservationTypes.ReservationInternal,
    stripePaymentIntentId : Text,
    now                  : Common.Timestamp,
  ) {
    reservation.status                := #confirmed;
    reservation.stripePaymentIntentId := ?stripePaymentIntentId;
    reservation.updatedAt             := now;
  };

  public func cancel(
    reservation : ReservationTypes.ReservationInternal,
    now         : Common.Timestamp,
  ) {
    reservation.status    := #cancelled;
    reservation.updatedAt := now;
  };

  public func getById(
    reservations  : List.List<ReservationTypes.ReservationInternal>,
    reservationId : Common.ReservationId,
  ) : ?ReservationTypes.ReservationInternal {
    reservations.find(func(r) { r.id == reservationId });
  };

  public func getByUser(
    reservations : List.List<ReservationTypes.ReservationInternal>,
    userId       : Common.UserId,
  ) : [ReservationTypes.Reservation] {
    reservations
      .filter(func(r) { Principal.equal(r.userId, userId) })
      .map<ReservationTypes.ReservationInternal, ReservationTypes.Reservation>(toPublic)
      .toArray();
  };

  public func getBySpot(
    reservations : List.List<ReservationTypes.ReservationInternal>,
    spotId       : Common.SpotId,
  ) : [ReservationTypes.Reservation] {
    reservations
      .filter(func(r) { r.spotId == spotId })
      .map<ReservationTypes.ReservationInternal, ReservationTypes.Reservation>(toPublic)
      .toArray();
  };

  /// Returns true if the new reservation [startTime, endTime) overlaps any existing active reservation for the same spot
  public func hasConflict(
    reservations : List.List<ReservationTypes.ReservationInternal>,
    spotId       : Common.SpotId,
    startTime    : Common.Timestamp,
    endTime      : Common.Timestamp,
  ) : Bool {
    reservations.any(func(r) {
      if (r.spotId != spotId) return false;
      switch (r.status) {
        case (#cancelled) return false;
        case (#completed) return false;
        case _           {};
      };
      // Overlap: not (endTime <= r.startTime or startTime >= r.endTime)
      not (endTime <= r.startTime or startTime >= r.endTime);
    });
  };
};
