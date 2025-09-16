import { TodoItem } from "@/app/types/toDo";

export const generateId = (): string => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export const createTodo = (title: string, description?: string): TodoItem => {
    return {
        id: generateId(),
        title: title.trim(),
        description: description?.trim() || undefined,
        completed: false,
        createdAt: new Date(),
    };
};

export const validateTodoTitle = (title: string): boolean => {
    return title.trim().length > 0 && title.trim().length <= 50;
};

export const validateTodoDescription = (description: string): boolean => {
    return description.trim().length <= 200;
};