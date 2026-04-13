import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Common "../types/common";

module {
  /// Rate limit window duration: 60 seconds in nanoseconds
  public let WINDOW_NS : Int = 60_000_000_000;
  public let MAX_CALLS_SEARCH : Nat = 30;
  public let MAX_CALLS_BOOKING : Nat = 10;

  /// Checks and increments the call counter. Traps if the limit is exceeded within the window.
  public func checkAndIncrement(
    rateLimits : Map.Map<Common.UserId, Common.RateLimitEntry>,
    caller     : Common.UserId,
    maxCalls   : Nat,
    now        : Common.Timestamp,
  ) {
    switch (rateLimits.get(caller)) {
      case null {
        // First call — insert a fresh entry
        let entry : Common.RateLimitEntry = {
          var callCount   = 1;
          var windowStart = now;
        };
        rateLimits.add(caller, entry);
      };
      case (?entry) {
        if (now - entry.windowStart >= WINDOW_NS) {
          // Window has expired — reset
          entry.windowStart := now;
          entry.callCount   := 1;
        } else if (entry.callCount >= maxCalls) {
          Runtime.trap("Rate limit exceeded — please try again later");
        } else {
          entry.callCount += 1;
        };
      };
    };
  };
};
