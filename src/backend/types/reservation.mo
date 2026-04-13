import Common "common";

module {
  public type ReservationStatus = {
    #pending;
    #confirmed;
    #active;
    #completed;
    #cancelled;
  };

  // Internal mutable reservation state
  public type ReservationInternal = {
    id : Common.ReservationId;
    userId : Common.UserId;
    spotId : Common.SpotId;
    startTime : Common.Timestamp;
    endTime : Common.Timestamp;
    totalPrice : Float;
    var status : ReservationStatus;
    var stripePaymentIntentId : ?Text;
    createdAt : Common.Timestamp;
    var updatedAt : Common.Timestamp;
  };

  // Shared (public API) type — no var fields
  public type Reservation = {
    id : Common.ReservationId;
    userId : Common.UserId;
    spotId : Common.SpotId;
    startTime : Common.Timestamp;
    endTime : Common.Timestamp;
    totalPrice : Float;
    status : ReservationStatus;
    stripePaymentIntentId : ?Text;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type CreateReservationRequest = {
    spotId : Common.SpotId;
    startTime : Common.Timestamp;
    durationHours : Nat;
  };
};
