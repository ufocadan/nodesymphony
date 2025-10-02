import { EventLoopVisualizer } from "@/components/event-loop/EventLoopVisualizer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EventLoopPage() {
  return (
    <div className="container mx-auto py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold">Event Loop Orchestration</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Visualize the Node.js event loop in real-time. Add tasks and watch them move through the call stack, Web APIs, and task queues.
        </p>
      </div>
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Event Loop Simulator</CardTitle>
        </CardHeader>
        <CardContent>
          <EventLoopVisualizer />
        </CardContent>
      </Card>
    </div>
  );
}
