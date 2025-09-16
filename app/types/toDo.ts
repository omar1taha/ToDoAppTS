export interface TodoItem {
    id: string;
    title: string;
    description?: string;
    completed: boolean;
    createdAt: Date;
}

export interface TodoInputProps {
    onAddTodo: (title: string, description?: string) => void;
}

export interface TodoItemProps {
    todo: TodoItem;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export interface TodoListProps {
    todos: TodoItem[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onClearCompleted: () => void;
}