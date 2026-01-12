import { TaskStatus } from '../enums/task-status.enum';

export class TaskResponseDto {
    id?: string;
    title?: string;
    description?: string;
    category?: string;
    status?: TaskStatus;
    createdAt?: Date;
    updatedAt?: Date;
}
