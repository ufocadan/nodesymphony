import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Network, FileJson, TestTube, BookText, GitCompare, MessageSquare, Scaling } from "lucide-react";

const userServiceCode = `// services/user-service/index.js
const express = require('express');
const bodyParser = require('body-parser');
const amqp = require('amqplib');

const app = express();
app.use(bodyParser.json());

const RABBITMQ_URL = 'amqp://localhost';

app.post('/signup', async (req, res) => {
  const { email, name } = req.body;
  if (!email || !name) {
    return res.status(400).send('Email and name are required');
  }

  // 1. Save user to the database (omitted for brevity)
  console.log(\`[User-Service] Saving user: \${email}\`);

  // 2. Publish an event
  try {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();
    const exchange = 'user_events';
    await channel.assertExchange(exchange, 'topic', { durable: false });
    
    const event = { userId: Date.now(), email, name };
    channel.publish(exchange, 'user.signed_up', Buffer.from(JSON.stringify(event)));
    console.log(\`[User-Service] Published 'user.signed_up' event for \${email}\`);
    
    await channel.close();
    await connection.close();
  } catch (error) {
    console.error('[User-Service] Failed to publish event', error);
    // Handle error, maybe queue for retry
  }

  res.status(201).send({ message: 'User created and event published' });
});

app.listen(3001, () => console.log('User-Service listening on port 3001'));
`;

const emailServiceCode = `// services/email-service/index.js
const amqp = require('amqplib');

const RABBITMQ_URL = 'amqp://localhost';

async function startConsumer() {
  try {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();
    const exchange = 'user_events';
    await channel.assertExchange(exchange, 'topic', { durable: false });

    // Create an exclusive, non-durable queue
    const { queue } = await channel.assertQueue('', { exclusive: true });
    console.log(\`[Email-Service] Waiting for events in queue: \${queue}\`);

    // Bind the queue to the 'user.signed_up' routing key
    channel.bindQueue(queue, exchange, 'user.signed_up');

    channel.consume(queue, (msg) => {
      if (msg.content) {
        const event = JSON.parse(msg.content.toString());
        console.log(\`[Email-Service] Received 'user.signed_up' event for \${event.email}\`);
        console.log(\`[Email-Service] Sending welcome email to \${event.email}...\`);
        // Logic to send email would go here
      }
    }, { noAck: true });

  } catch (error) {
    console.error('[Email-Service] Consumer failed', error);
  }
}

startConsumer();
`;

const integrationTestCode = `// tests/integration.test.js
const axios = require('axios');
const amqp = require('amqplib');
const assert = require('assert');

describe('User Signup Flow', () => {
  it('should publish a user.signed_up event when a user signs up', async () => {
    let eventReceived = null;
    const testEmail = \`test-\${Date.now()}@example.com\`;

    // 1. Setup a temporary consumer to listen for the event
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();
    const exchange = 'user_events';
    const { queue } = await channel.assertQueue('', { exclusive: true });
    channel.bindQueue(queue, exchange, 'user.signed_up');

    const consumer = new Promise(resolve => {
        channel.consume(queue, (msg) => {
            if (msg) {
              eventReceived = JSON.parse(msg.content.toString());
              resolve();
            }
        }, { noAck: true });
    });

    // 2. Trigger the action by calling the User-Service endpoint
    await axios.post('http://localhost:3001/signup', {
      email: testEmail,
      name: 'Test User'
    });

    // 3. Wait for the event to be received
    await consumer;

    // 4. Assert the event content is correct
    assert.strictEqual(eventReceived.email, testEmail);

    await channel.close();
    await connection.close();
  }).timeout(5000); // Increase timeout for async operations
});
`;

export default function MicroservicesPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Microservice Modulator</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Dive into event-driven microservices. Understand how independent services communicate asynchronously to build resilient and scalable systems.
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Principles of Event-Driven Microservices</CardTitle>
                        <CardDescription>Building systems from small, independent services that react to events.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            <li><strong>Single Responsibility:</strong> Each microservice owns a specific business capability (e.g., user management, order processing).</li>
                            <li><strong>Loose Coupling:</strong> Services don't call each other directly. They communicate by producing and consuming events via a message broker, reducing dependencies.</li>
                            <li><strong>Asynchronous Communication:</strong> Services publish events without waiting for a response. This improves system resilience; a consumer being down doesn't block the producer.</li>
                            <li><strong>Decentralized Data:</strong> Each service manages its own database. Data consistency is achieved through events, a concept known as eventual consistency.</li>
                            <li><strong>Independent Deployment:</strong> A change to one microservice can be deployed without affecting others, enabling faster and safer release cycles.</li>
                        </ul>
                    </CardContent>
                </Card>
                
                 <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                             <Scaling className="h-8 w-8 text-primary" />
                            <CardTitle>High-Level Design & Scalability</CardTitle>
                        </div>
                        <CardDescription>
                            Architectural choices that enable systems to grow and handle increased load.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="font-semibold flex items-center gap-2 mb-2"><GitCompare className="h-5 w-5" />Monolith vs. Microservices</h3>
                            <div className="grid md:grid-cols-2 gap-4 text-sm">
                                <div className="bg-muted/50 p-4 rounded-lg">
                                    <h4 className="font-bold">Monolith</h4>
                                    <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                                        <li>Single, unified codebase and deployment unit.</li>
                                        <li>Simpler to develop and test initially.</li>
                                        <li>Scaling requires scaling the entire application.</li>
                                        <li>Can become complex and slow down development over time.</li>
                                    </ul>
                                </div>
                                 <div className="bg-muted/50 p-4 rounded-lg">
                                    <h4 className="font-bold">Microservices</h4>
                                    <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                                        <li>Application is split into small, independent services.</li>
                                        <li>Enables independent scaling of components based on load.</li>
                                        <li>Fault isolation: failure in one service doesn't take down the whole system.</li>
                                        <li>Increases operational complexity (deployment, monitoring, networking).</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                         <div>
                            <h3 className="font-semibold flex items-center gap-2 mb-2"><MessageSquare className="h-5 w-5" />Communication Patterns</h3>
                             <p className="text-sm text-muted-foreground mb-4">How services talk to each other is a critical design decision.</p>
                             <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                <li><strong>Asynchronous (Event-Driven):</strong> Services communicate via a message broker. The producer sends an event and doesn't wait for a response. This is the model shown in the code examples below.
                                    <ul className="list-disc pl-6 mt-1">
                                        <li className="text-green-600"><strong>Pros:</strong> High scalability, resilience, loose coupling.</li>
                                        <li className="text-red-600"><strong>Cons:</strong> Complex data consistency (eventual consistency), harder to trace requests.</li>
                                    </ul>
                                </li>
                                 <li><strong>Synchronous (Request/Response):</strong> Services make direct calls to each other (e.g., via HTTP/gRPC), often through an API Gateway, and wait for a response.
                                     <ul className="list-disc pl-6 mt-1">
                                        <li className="text-green-600"><strong>Pros:</strong> Simpler to reason about, immediate feedback.</li>
                                        <li className="text-red-600"><strong>Cons:</strong> Tightly coupled services, risk of cascading failures (one service down can affect others).</li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                             <Network className="h-8 w-8 text-primary" />
                            <CardTitle>Example: User Signup Flow</CardTitle>
                        </div>
                        <CardDescription>
                            Let's model a simple user signup. When a new user signs up, we want to create their account and send them a welcome email.
                            This involves two services: a `User-Service` and an `Email-Service`.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold mb-2">User-Service (Event Producer)</h4>
                            <p className="text-sm text-muted-foreground mb-2">Handles the user creation via an API endpoint and publishes a `user.signed_up` event to a message broker (like RabbitMQ).</p>
                            <CodeBlock lang="javascript" code={userServiceCode} />
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Email-Service (Event Consumer)</h4>
                            <p className="text-sm text-muted-foreground mb-2">Subscribes to `user.signed_up` events. When it receives one, it triggers the logic to send a welcome email.</p>
                            <CodeBlock lang="javascript" code={emailServiceCode} />
                        </div>
                    </CardContent>
                </Card>
                
                <div className="grid md:grid-cols-2 gap-8">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <TestTube className="h-6 w-6 text-primary" />
                                <CardTitle>Integration Testing</CardTitle>
                            </div>
                            <CardDescription>Testing the flow across services.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm text-muted-foreground mb-2">Integration tests verify that services work together correctly. The test should simulate the trigger (API call) and then listen on the message broker to assert that the correct event was published.</p>
                            <CodeBlock lang="javascript" code={integrationTestCode} />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                             <div className="flex items-center gap-4">
                                <BookText className="h-6 w-6 text-primary" />
                                <CardTitle>Logging and Debugging</CardTitle>
                            </div>
                            <CardDescription>Gaining visibility into a distributed system.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <Alert>
                                <FileJson className="h-4 w-4" />
                                <AlertTitle>Structured Logging is Key</AlertTitle>
                                <AlertDescription>
                                    <ul className="list-disc pl-5 space-y-2">
                                        <li><strong>Use JSON:</strong> Log in a structured format like JSON. It's machine-readable and easy to query in tools like Elasticsearch or Splunk.</li>
                                        <li><strong>Correlation ID:</strong> Generate a unique ID at the start of a request (e.g., in the API gateway). Pass this ID in all subsequent events and log it in every service. This lets you trace a single request across the entire system.</li>
                                        <li><strong>Example Log Entry:</strong>
                                            <CodeBlock lang="json" code={`{\n  "timestamp": "2024-01-01T12:00:01Z",\n  "level": "info",\n  "service": "Email-Service",\n  "correlationId": "abc-123",\n  "message": "Received 'user.signed_up' event",\n  "event": { "userId": 42, "email": "test@example.com" }\n}`} />
                                        </li>
                                    </ul>
                                </AlertDescription>
                            </Alert>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
