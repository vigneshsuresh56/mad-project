import Common "common";

module {
  public type AuditAction = {
    #reservationCreated : { reservationId : Common.ReservationId; spotId : Common.SpotId };
    #reservationConfirmed : { reservationId : Common.ReservationId };
    #reservationCancelled : { reservationId : Common.ReservationId };
    #spotCreated : { spotId : Common.SpotId };
    #spotUpdated : { spotId : Common.SpotId };
    #spotToggled : { spotId : Common.SpotId; isActive : Bool };
    #roleChanged : { target : Common.UserId; newRole : Text };
  };

  public type AuditEntry = {
    id : Nat;
    initiator : Common.UserId;
    action : AuditAction;
    timestamp : Common.Timestamp;
  };
};
