import { Injectable } from "@nestjs/common";
import { CanActivate, ExecutionContext } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Permission } from "../../../data/src/enums/permission.enum";
import { REQUIRE_PERMISSION_KEY } from "../decorators/require-permission.decorator";
import { resolvePermissions } from "../permissions/permission-resolver";
import { AuthUser } from "../types/rbac.types";

@Injectable()
export class RbacGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const requiredPermission = this.reflector.get<Permission>(
            REQUIRE_PERMISSION_KEY,
            context.getHandler(),
        );

        if (!requiredPermission) {
            return true;
        }

        const request = context.switchToHttp().getRequest();
        const user: AuthUser = request.user;

        const permissions = resolvePermissions(user.role);

        return permissions.has(requiredPermission);
    }
}
