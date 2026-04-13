import List "mo:core/List";
import Principal "mo:core/Principal";
import Common "../types/common";
import AuditTypes "../types/audit";

module {
  /// Appends a new audit entry. Returns the new nextAuditId (caller must update their var).
  public func log(
    entries : List.List<AuditTypes.AuditEntry>,
    nextId  : Nat,
    actor_  : Common.UserId,
    action  : AuditTypes.AuditAction,
    now     : Common.Timestamp,
  ) : Nat {
    let entry : AuditTypes.AuditEntry = {
      id        = nextId;
      initiator = actor_;
      action    = action;
      timestamp = now;
    };
    entries.add(entry);
    nextId + 1;
  };

  public func getAll(entries : List.List<AuditTypes.AuditEntry>) : [AuditTypes.AuditEntry] {
    entries.toArray();
  };

  public func getByActor(
    entries : List.List<AuditTypes.AuditEntry>,
    actor_  : Common.UserId,
  ) : [AuditTypes.AuditEntry] {
    entries
      .filter(func(e) { Principal.equal(e.initiator, actor_) })
      .toArray();
  };
};
