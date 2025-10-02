import { NextResponse } from 'next/server';
import { tasks } from '@/lib/data';
import type { Task } from '@/lib/data';

// GET all tasks
export async function GET() {
    try {
        // In a real app, you'd fetch from a database here.
        return NextResponse.json(tasks);
    } catch (error) {
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

// POST a new task
export async function POST(request: Request) {
    try {
        const { title } = await request.json();

        if (!title) {
            return NextResponse.json({ message: 'Title is required' }, { status: 400 });
        }

        const newTask: Task = {
            id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
            title,
            completed: false
        };

        // In a real app, you'd insert into a database here.
        tasks.push(newTask);

        return NextResponse.json(newTask, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
