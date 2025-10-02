export interface Task {
    id: number;
    title: string;
    completed: boolean;
}

export let tasks: Task[] = [
    { id: 1, title: 'Setup Node.js project', completed: true },
    { id: 2, title: 'Visualize Event Loop', completed: false },
    { id: 3, title: 'Implement Streams', completed: false },
    { id: 4, title: 'Create REST API', completed: true },
    { id: 5, title: 'Connect to PostgreSQL', completed: false },
];
