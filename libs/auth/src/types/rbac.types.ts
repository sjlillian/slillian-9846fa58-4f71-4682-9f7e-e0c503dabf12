import { Role } from '../../../data/src/enums/role.enum';

export interface AuthUser {
    userId: string;
    role: Role;
    organizationId: string;
}
