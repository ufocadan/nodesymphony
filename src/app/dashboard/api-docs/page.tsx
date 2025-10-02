
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { Badge } from "@/components/ui/badge";
import { TaskList } from "./_components/TaskList";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Terminal } from "lucide-react";


export default function ApiDocsPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">REST API Conductor</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    A guide to the basic RESTful API for managing tasks, built with Next.js Route Handlers. Below is a live demonstration interacting with the API.
                </p>
            </div>
            
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Live API Demonstration</CardTitle>
                    <CardDescription>This component is actively making requests to your `/api/tasks` endpoints.</CardDescription>
                </CardHeader>
                <CardContent>
                    <TaskList />
                </CardContent>
            </Card>

            <Alert className="mb-8">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Testing & Debugging This API</AlertTitle>
                <AlertDescription>
                    <p>To see the API requests in action, open your browser's developer tools (usually by pressing F12) and go to the "Network" tab. As you add, complete, or delete tasks in the demo above, you will see the corresponding `GET`, `POST`, `PUT`, and `DELETE` requests being made to the `/api/tasks` endpoint.</p>
                </AlertDescription>
            </Alert>


            <div className="space-y-8">
                <ApiEndpoint
                    method="GET"
                    path="/api/tasks"
                    description="Retrieve a list of all tasks."
                    responseCode="200 OK"
                    responseBody={`[
  {
    "id": 1,
    "title": "Setup Node.js project",
    "completed": true
  },
  {
    "id": 2,
    "title": "Visualize Event Loop",
    "completed": false
  }
]`}
                />

                <ApiEndpoint
                    method="GET"
                    path="/api/tasks/{id}"
                    description="Retrieve a single task by its ID."
                    responseCode="200 OK"
                    responseBody={`{
  "id": 1,
  "title": "Setup Node.js project",
  "completed": true
}`}
                />

                <ApiEndpoint
                    method="POST"
                    path="/api/tasks"
                    description="Create a new task."
                    requestBody={`{
  "title": "Implement Streams"
}`}
                    responseCode="201 Created"
                    responseBody={`{
  "id": 3,
  "title": "Implement Streams",
  "completed": false
}`}
                />

                <ApiEndpoint
                    method="PUT"
                    path="/api/tasks/{id}"
                    description="Update an existing task."
                    requestBody={`{
  "title": "Visualize Event Loop (updated)",
  "completed": true
}`}
                    responseCode="200 OK"
                    responseBody={`{
  "id": 2,
  "title": "Visualize Event Loop (updated)",
  "completed": true
}`}
                />

                <ApiEndpoint
                    method="DELETE"
                    path="/api/tasks/{id}"
                    description="Delete a task by its ID."
                    responseCode="204 No Content"
                    responseBody=""
                />
            </div>
        </div>
    );
}

interface ApiEndpointProps {
    method: "GET" | "POST" | "PUT" | "DELETE";
    path: string;
    description: string;
    requestBody?: string;
    responseCode: string;
    responseBody: string;
}

const methodColors = {
    GET: "bg-blue-600",
    POST: "bg-green-600",
    PUT: "bg-yellow-600",
    DELETE: "bg-red-600",
};


function ApiEndpoint({ method, path, description, requestBody, responseCode, responseBody }: ApiEndpointProps) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Badge className={`text-white text-sm ${methodColors[method]}`}>{method}</Badge>
                    <CardTitle className="font-code text-xl">{path}</CardTitle>
                </div>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {requestBody && (
                        <div>
                            <h4 className="font-semibold mb-2">Request Body</h4>
                            <CodeBlock code={requestBody} lang="json" />
                        </div>
                    )}
                    <div>
                        <h4 className="font-semibold mb-2">Example Response ({responseCode})</h4>
                        {responseBody ? <CodeBlock code={responseBody} lang="json" /> : <p className="text-sm text-muted-foreground italic">No response body.</p>}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
