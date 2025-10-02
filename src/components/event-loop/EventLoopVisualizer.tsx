"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, FastForward, RotateCcw } from 'lucide-react';
import { QueueColumn } from './QueueColumn';
import { TaskCard } from './TaskCard';
import type { Task, TaskType } from './types';
import { CodeBlock } from '../shared/CodeBlock';
import { useToast } from '@/hooks/use-toast';

let taskIdCounter = 0;

const getCodeSnippet = (type: TaskType, duration?: number): string => {
  switch (type) {
    case 'setTimeout':
      return `console.log('Start');\n\nsetTimeout(() => {\n  console.log('Timeout callback!');\n}, ${duration});\n\nconsole.log('End');`;
    case 'Promise':
      return `console.log('Start');\n\nnew Promise((resolve) => {\n  console.log('Promise executor');\n  resolve('Promise resolved!');\n}).then((val) => {\n  console.log(val);\n});\n\nconsole.log('End');`;
    case 'async/await':
      return `async function run() {\n  console.log('Start');\n\n  const result = await Promise.resolve('Async/Await done!');\n  console.log(result);\n\n  console.log('End');\n}\n\nrun();`;
    default:
      return '';
  }
};

export function EventLoopVisualizer() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [callStack, setCallStack] = useState<Task[]>([]);
  const [webApis, setWebApis] = useState<Task[]>([]);
  const [microtaskQueue, setMicrotaskQueue] = useState<Task[]>([]);
  const [macrotaskQueue, setMacrotaskQueue] = useState<Task[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const { toast } = useToast();

  const resetState = useCallback(() => {
    setTasks([]);
    setCallStack([]);
    setWebApis([]);
    setMicrotaskQueue([]);
    setMacrotaskQueue([]);
    setLogs(['Simulator reset.']);
    taskIdCounter = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
  }, []);

  const log = (message: string) => {
    setLogs(prev => [...prev, message]);
  };

  const processCallStack = () => {
    if (callStack.length > 0) {
      const task = callStack[0];
      log(`Executing from Call Stack: ${task.label}`);
      
      switch (task.type) {
        case 'setTimeout':
          log(`'setTimeout' moves to Web APIs.`);
          setWebApis(prev => [...prev, { ...task, status: 'api' }]);
          const timerId = setTimeout(() => {
            setWebApis(prev => prev.filter(t => t.id !== task.id));
            setMacrotaskQueue(prev => [...prev, { ...task, status: 'macro' }]);
            log(`'setTimeout' callback for Task ${task.id} is ready, moved to Macrotask Queue.`);
          }, task.duration);
          // This is a simple way to manage timers in the simulation
          // A more robust implementation would store and clear these timers on reset
          break;
        case 'Promise':
          log(`Promise for Task ${task.id} resolved, '.then' callback moved to Microtask Queue.`);
          setMicrotaskQueue(prev => [...prev, { ...task, status: 'micro' }]);
          break;
        case 'async/await':
          log(`'await' for Task ${task.id} pauses execution, callback moved to Microtask Queue.`);
          setMicrotaskQueue(prev => [...prev, { ...task, status: 'micro' }]);
          break;
      }
      setCallStack(prev => prev.slice(1));
      return true;
    }
    return false;
  };
  
  const processMicrotaskQueue = () => {
    if (microtaskQueue.length > 0) {
      const task = microtaskQueue[0];
      log(`Executing from Microtask Queue: ${task.label}`);
      setMicrotaskQueue(prev => prev.slice(1));
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: 'done' } : t));
      return true;
    }
    return false;
  };

  const processMacrotaskQueue = () => {
    if (callStack.length === 0 && microtaskQueue.length === 0 && macrotaskQueue.length > 0) {
      const task = macrotaskQueue[0];
      log(`Executing from Macrotask Queue: ${task.label}`);
      setMacrotaskQueue(prev => prev.slice(1));
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: 'done' } : t));
      return true;
    }
    return false;
  };

  const eventLoopTick = useCallback(() => {
    if (processCallStack()) return;
    if (processMicrotaskQueue()) return;
    if (processMacrotaskQueue()) return;
  }, [callStack, microtaskQueue, macrotaskQueue]);
  

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(eventLoopTick, speed);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, speed, eventLoopTick]);

  const addTask = (type: TaskType) => {
    const duration = type === 'setTimeout' ? 2000 : undefined;
    const newTask: Task = {
      id: ++taskIdCounter,
      type,
      label: `Task ${taskIdCounter}: ${type}`,
      status: 'pending',
      code: getCodeSnippet(type, duration),
      duration: duration
    };
    setTasks(prev => [...prev, newTask]);
    setCallStack(prev => [...prev, { ...newTask, status: 'stack' }]);
    log(`Added ${newTask.label} to Call Stack.`);
    toast({
      title: "Task Added",
      description: `${newTask.label} has been added to the call stack.`,
    })
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 items-center p-4 bg-muted/50 rounded-lg border">
        <h3 className="text-lg font-semibold mr-4">Controls</h3>
        <Button onClick={() => addTask('setTimeout')} variant="outline">Add setTimeout</Button>
        <Button onClick={() => addTask('Promise')} variant="outline">Add Promise</Button>
        <Button onClick={() => addTask('async/await')} variant="outline">Add async/await</Button>
        <div className="flex-grow"></div>
        <Button onClick={() => setIsRunning(!isRunning)} variant="secondary">
          {isRunning ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
          {isRunning ? 'Pause' : 'Play'}
        </Button>
        <Button onClick={eventLoopTick} disabled={isRunning} variant="secondary">
          <FastForward className="mr-2 h-4 w-4" />
          Next Tick
        </Button>
        <Button onClick={resetState} variant="destructive">
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 min-h-[300px]">
        <QueueColumn title="Call Stack">
          {callStack.map(task => <TaskCard key={task.id} task={task} />)}
        </QueueColumn>
        <QueueColumn title="Web APIs">
          {webApis.map(task => <TaskCard key={task.id} task={task} />)}
        </QueueColumn>
        <QueueColumn title="Microtask Queue">
          {microtaskQueue.map(task => <TaskCard key={task.id} task={task} />)}
        </QueueColumn>
        <QueueColumn title="Macrotask Queue">
          {macrotaskQueue.map(task => <TaskCard key={task.id} task={task} />)}
        </QueueColumn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-lg font-semibold mb-2 font-headline">Code Snippets</h3>
          <div className="space-y-4">
            {tasks.filter(t => t.status !== 'done').slice(-2).map(task => (
              <CodeBlock key={task.id} code={task.code} />
            ))}
            {tasks.filter(t => t.status !== 'done').length === 0 && (
                 <div className="p-4 bg-muted/50 rounded-lg border text-muted-foreground text-center">Add a task to see code here.</div>
            )}
          </div>
        </div>
        <div>
           <h3 className="text-lg font-semibold mb-2 font-headline">Logs</h3>
           <div className="h-64 bg-muted/50 rounded-lg border p-4 overflow-y-auto font-code text-sm">
                {logs.map((logMsg, i) => (
                    <p key={i} className="whitespace-pre-wrap">&gt; {logMsg}</p>
                ))}
           </div>
        </div>
      </div>
    </div>
  );
}
