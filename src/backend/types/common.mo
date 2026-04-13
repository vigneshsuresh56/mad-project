module {
  public type UserId = Principal;
  public type SpotId = Nat;
  public type ReservationId = Nat;
  public type Timestamp = Int; // nanoseconds from Time.now()

  // Mutable counter — passed by reference into mixins so they can increment
  public type Counter = { var val : Nat };
  public func counter(initial : Nat) : Counter { { var val = initial } };

  // Rate limiting window entry
  public type RateLimitEntry = {
    var callCount : Nat;
    var windowStart : Timestamp;
  };
};
