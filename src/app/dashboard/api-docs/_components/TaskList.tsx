
"use client";

import { useState, useEffect, useOptimistic, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash2, Loader2, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import type { Task } from '@/lib/data';

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const [optimisticTasks, setOptimisticTasks] = useOptimistic(
    tasks,
    (state: Task[], { action, task, taskId }: { action: string, task?: Task, taskId?: number }) => {
      switch (action) {
        case 'add':
          return [...state, task!];
        case 'delete':
          return state.filter(t => t.id !== taskId);
        case 'toggle':
          return state.map(t =>
            t.id === taskId ? { ...t, completed: !t.completed } : t
          );
        default:
          return state;
      }
    }
  );

  const fetchTasks = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/tasks');
      if (!res.ok) throw new Error('Failed to fetch tasks');
      const data: Task[] = await res.json();
      setTasks(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const title = formData.get('title') as string;

    if (!title) return;

    const newTask: Task = { id: Date.now(), title, completed: false };
    
    form.reset();
    setOptimisticTasks({ action: 'add', task: newTask });

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error('Failed to add task.');
      // Refetch to sync state with server
      await fetchTasks();
      toast({
        title: "Task Added",
        description: `"${title}" has been successfully added.`,
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error adding task",
        description: "Could not add the new task. Please try again.",
      });
      // Revert optimistic update on failure
      await fetchTasks();
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    setOptimisticTasks({ action: 'delete', taskId });
    try {
      const res = await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete task.');
      await fetchTasks(); // Sync state
      toast({
          title: "Task Deleted",
          description: "The task has been removed.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error deleting task",
        description: "Could not delete the task. Please try again.",
      });
      await fetchTasks(); // Revert
    }
  };

  const handleToggleTask = async (taskId: number) => {
    setOptimisticTasks({ action: 'toggle', taskId });
    const originalTask = tasks.find(t => t.id === taskId);

    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !originalTask?.completed }),
      });
      if (!res.ok) throw new Error('Failed to update task.');
      await fetchTasks(); // Sync state
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error updating task",
        description: "Could not update the task status. Please try again.",
      });
      await fetchTasks(); // Revert
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (error) {
    return <div className="text-destructive p-4 text-center">{error}</div>;
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleAddTask} className="flex gap-2">
        <Input name="title" placeholder="Add a new task..." autoComplete="off" />
        <Button type="submit"><Plus className="h-4 w-4" /> Add Task</Button>
      </form>
      <div className="space-y-2 rounded-md border p-2">
        {optimisticTasks.length > 0 ? (
          optimisticTasks.map(task => (
            <div key={task.id} className="flex items-center gap-2 p-2 rounded-md hover:bg-muted/50">
              <Checkbox
                id={`task-${task.id}`}
                checked={task.completed}
                onCheckedChange={() => handleToggleTask(task.id)}
              />
              <label
                htmlFor={`task-${task.id}`}
                className={cn(
                  "flex-grow text-sm cursor-pointer",
                  task.completed && "text-muted-foreground line-through"
                )}
              >
                {task.title}
              </label>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={() => handleDeleteTask(task.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))
        ) : (
          <p className="text-center text-sm text-muted-foreground p-4">No tasks yet. Add one above!</p>
        )}
      </div>
    </div>
  );
}

