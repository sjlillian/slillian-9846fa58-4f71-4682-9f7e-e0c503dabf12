import { Role } from "../../../data/src/enums/role.enum";
import { Permission } from "../../../data/src/enums/permission.enum";
import { ROLE_PERMISSIONS } from "./role-permission.map";

export function resolvePermissions(role: Role): Set<Permission> {
    return new Set(ROLE_PERMISSIONS[role] ?? []); // Return an empty set if no permissions are found
}
