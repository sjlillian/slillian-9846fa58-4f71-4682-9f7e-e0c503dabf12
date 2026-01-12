import { TaskStatus } from '../enums/task-status.enum';

export class UpdateTaskDto {
    title?: string;
    description?: string;
    category?: string;
    status?: TaskStatus;
    assignedToUserId?: string;
}
