import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";

const singletonCode = `// lib/db.ts
class MockDbClient {
  constructor() {
    console.log("Database Client instantiated");
  }
  // ... query methods
}

class Database {
  private static instance: MockDbClient;

  private constructor() { /* private constructor */ }

  public static getInstance(): MockDbClient {
    if (!Database.instance) {
      Database.instance = new MockDbClient();
    }
    return Database.instance;
  }
}

export const db = Database.getInstance();
`;

const factoryCode = `// A simplified factory function concept
// From our Event Loop Visualizer

function createTask(type: TaskType): Task {
  const id = getNewTaskId();
  switch (type) {
    case 'setTimeout':
      return { id, type, label: 'setTimeout Task', ... };
    case 'Promise':
      return { id, type, label: 'Promise Task', ... };
    default:
      throw new Error('Unknown task type');
  }
}

// Usage:
const timeoutTask = createTask('setTimeout');
const promiseTask = createTask('Promise');
`;

const observerCode = `// The core of React's state management follows the Observer pattern.
// Simplified example from our Event Loop Visualizer

function EventLoopVisualizer() {
  // 'State' is the subject that components observe
  const [callStack, setCallStack] = useState([]);
  const [microtaskQueue, setMicrotaskQueue] = useState([]);

  // This function changes the state
  const addTask = (task) => {
    setCallStack(prev => [...prev, task]);
  };

  return (
    <div>
      {/* These components are 'Observers'. They re-render when state changes. */}
      <QueueColumn title="Call Stack" tasks={callStack} />
      <QueueColumn title="Microtask Queue" tasks={microtaskQueue} />
    </div>
  );
}
`;


export default function PatternsPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Design Pattern Synthesizer</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Exploring common design patterns used to enhance the application's architecture, maintainability, and scalability.
                </p>
            </div>

            <div className="space-y-8">
                <PatternCard
                    title="Singleton Pattern"
                    description="Ensures a class has only one instance and provides a global point of access to it. We use this for our database connection to avoid creating multiple connection pools."
                    code={singletonCode}
                />
                <PatternCard
                    title="Factory Pattern"
                    description="Provides an interface for creating objects in a superclass, but allows subclasses to alter the type of objects that will be created. In our app, a simplified version is used to create different types of asynchronous tasks for the event loop simulation."
                    code={factoryCode}
                />
                <PatternCard
                    title="Observer Pattern"
                    description="Defines a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically. React's core state management (`useState`, `useEffect`) is a prime example of this pattern in action."
                    code={observerCode}
                />
            </div>
        </div>
    );
}


function PatternCard({ title, description, code }: { title: string, description: string, code: string }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <CodeBlock code={code} />
            </CardContent>
        </Card>
    );
}
