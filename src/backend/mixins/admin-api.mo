import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import AuditTypes "../types/audit";
import AuditLib "../lib/audit";

mixin (
  accessControlState : AccessControl.AccessControlState,
  auditEntries       : List.List<AuditTypes.AuditEntry>,
  nextAuditId        : Common.Counter,
) {
  /// Admin-only — retrieve all audit log entries
  public query ({ caller }) func getAuditLog() : async [AuditTypes.AuditEntry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin role required");
    };
    AuditLib.getAll(auditEntries);
  };

  /// Admin-only — assign a role to a user (wraps authorization extension)
  public shared ({ caller }) func assignUserRole(target : Common.UserId, role : AccessControl.UserRole) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin role required");
    };
    AccessControl.assignRole(accessControlState, caller, target, role);
    let roleText = switch (role) {
      case (#admin) "admin";
      case (#user)  "user";
      case (#guest) "guest";
    };
    let now = Time.now();
    nextAuditId.val := AuditLib.log(
      auditEntries, nextAuditId.val, caller,
      #roleChanged { target = target; newRole = roleText },
      now,
    );
  };

  /// Admin-only — get full user role
  public query ({ caller }) func getUserRole(target : Common.UserId) : async AccessControl.UserRole {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin role required");
    };
    AccessControl.getUserRole(accessControlState, target);
  };
};
