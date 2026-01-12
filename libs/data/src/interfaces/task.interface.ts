import { TaskStatus } from '../enums/task-status.enum';

export interface Task {
    id: string;
    title: string;
    description?: string;
    category: string;
    status: TaskStatus;
    organizationId: string;
    createdByUserId: string;
    assignedToUserId?: string;
    createdAt: Date;
    updatedAt: Date;
}
