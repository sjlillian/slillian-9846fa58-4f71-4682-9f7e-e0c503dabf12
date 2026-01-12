import { Role } from "../../../data/src/enums/role.enum";
import { Permission } from "../../../data/src/enums/permission.enum";

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
    [Role.Viewer]: [
        Permission.TaskRead,
    ],

    [Role.Admin]: [
        Permission.TaskRead,
        Permission.TaskCreate,
        Permission.TaskUpdate,
        Permission.TaskDelete,
    ],

    [Role.Owner]: [
        Permission.TaskRead,
        Permission.TaskCreate,
        Permission.TaskUpdate,
        Permission.TaskDelete,

        Permission.AuditRead,
        Permission.UserManage,
        Permission.OrgManage,
    ],
};
