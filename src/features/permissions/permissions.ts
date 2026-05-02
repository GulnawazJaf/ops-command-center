export type Role = "admin" | "manager" | "support" | "viewer";

export type Permission =
  | "team.invite"
  | "team.role.update"
  | "team.deactivate"
  | "ticket.assign"
  | "ticket.priority.update"
  | "billing.view"
  | "billing.update"
  | "audit.view";

const rolePermissions: Record<Role, Permission[]> = {
  admin: [
    "team.invite",
    "team.role.update",
    "team.deactivate",
    "ticket.assign",
    "ticket.priority.update",
    "billing.view",
    "billing.update",
    "audit.view"
  ],
  manager: [
    "team.invite",
    "ticket.assign",
    "ticket.priority.update",
    "billing.view",
    "audit.view"
  ],
  support: ["ticket.assign", "ticket.priority.update"],
  viewer: []
};

export function can(role: Role, permission: Permission) {
  return rolePermissions[role].includes(permission);
}

