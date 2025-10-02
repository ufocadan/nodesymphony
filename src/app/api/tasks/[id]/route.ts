import { NextResponse } from 'next/server';
import { tasks } from '@/lib/data';
import type { Task } from '@/lib/data';

interface Params {
    params: { id: string };
}

// GET a single task by ID
export async function GET(request: Request, { params }: Params) {
    try {
        const id = parseInt(params.id, 10);
        const task = tasks.find(t => t.id === id);

        if (!task) {
            return NextResponse.json({ message: 'Task not found' }, { status: 404 });
        }

        return NextResponse.json(task);
    } catch (error) {
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

// PUT (update) a task by ID
export async function PUT(request: Request, { params }: Params) {
    try {
        const id = parseInt(params.id, 10);
        const taskIndex = tasks.findIndex(t => t.id === id);

        if (taskIndex === -1) {
            return NextResponse.json({ message: 'Task not found' }, { status: 404 });
        }
        
        const body = await request.json();
        const { title, completed } = body;

        const updatedTask: Task = {
            ...tasks[taskIndex],
            title: title ?? tasks[taskIndex].title,
            completed: completed ?? tasks[taskIndex].completed,
        };

        tasks[taskIndex] = updatedTask;

        return NextResponse.json(updatedTask);
    } catch (error) {
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

// DELETE a task by ID
export async function DELETE(request: Request, { params }: Params) {
    try {
        const id = parseInt(params.id, 10);
        const taskIndex = tasks.findIndex(t => t.id === id);

        if (taskIndex === -1) {
            return NextResponse.json({ message: 'Task not found' }, { status: 404 });
        }
        
        tasks.splice(taskIndex, 1);
        
        return new NextResponse(null, { status: 204 });

    } catch (error) {
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
