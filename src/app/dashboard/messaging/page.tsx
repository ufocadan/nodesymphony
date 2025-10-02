import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

const producerCode = `const EventEmitter = require('events');

class MessageBroker extends EventEmitter {}

const broker = new MessageBroker();

// Producer: publishes a 'new-message' event
function publishMessage(topic, message) {
  console.log(\`[PRODUCER] Publishing to topic '\${topic}':\`, message);
  broker.emit(topic, message);
}

// Example Usage
publishMessage('user-signups', { email: 'test@example.com', name: 'John Doe' });
publishMessage('order-placed', { orderId: '123', amount: 99.99 });
`;

const consumerCode = `const EventEmitter = require('events');

// --- Assume broker is a shared instance ---
class MessageBroker extends EventEmitter {}
const broker = new MessageBroker();
// -----------------------------------------

// Consumer: subscribes to a 'new-message' event
function subscribeToTopic(topic, consumerId) {
  broker.on(topic, (message) => {
    console.log(\`[\${consumerId}] received message on topic '\${topic}':\`, message);
    // Process the message...
  });
}

// Example Usage
subscribeToTopic('user-signups', 'EmailService');
subscribeToTopic('user-signups', 'AnalyticsService');
subscribeToTopic('order-placed', 'ShippingService');

// --- To see it in action, you need a producer publishing messages ---
// broker.emit('user-signups', { email: 'another@example.com' });
`;

const testingProducerCode = `const sinon = require('sinon');
const assert = require('assert');
const { broker, publishMessage } = require('./producer');

describe('Producer', () => {
  it('should emit the correct event with the correct payload', () => {
    // Spy on the broker's emit method
    const brokerSpy = sinon.spy(broker, 'emit');

    const topic = 'test-topic';
    const message = { data: 'hello' };

    publishMessage(topic, message);

    // Assert that emit was called once
    assert(brokerSpy.calledOnce);
    // Assert that it was called with the correct arguments
    assert(brokerSpy.calledWith(topic, message));

    brokerSpy.restore();
  });
});
`;

const testingConsumerCode = `const assert = require('assert');
const { broker, processMessage } = require('./consumer');

describe('Consumer', () => {
  it('should process a message when its event is emitted', (done) => {
    const topic = 'test-topic';
    const message = { id: 1 };

    // The consumer has an internal function to process the message.
    // We can test that function, or test the side-effect.
    // Here we'll just confirm it was called.
    const callback = (data) => {
      assert.deepStrictEqual(data, message);
      done();
    };

    // Temporarily subscribe for the test
    broker.once(topic, callback);

    // Emit a message to trigger the consumer
    broker.emit(topic, message);
  });
});
`;

export default function MessagingPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Message Queue Messenger</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Explore asynchronous communication with message queues. Learn the core principles of brokers like RabbitMQ and Kafka, and see producer/consumer patterns in action.
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Core Concepts</CardTitle>
                        <CardDescription>Understanding the building blocks of message-oriented middleware.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            <li><strong>Producer:</strong> The application that sends messages. It publishes messages to an exchange or topic.</li>
                            <li><strong>Consumer:</strong> The application that receives messages. It subscribes to a queue to process messages.</li>
                            <li><strong>Queue:</strong> A buffer that stores messages. Messages are held in the queue until a consumer retrieves them.</li>
                            <li><strong>Exchange (RabbitMQ):</strong> Receives messages from producers and pushes them to queues depending on rules called bindings.</li>
                            <li><strong>Topic (Kafka):</strong> A category or feed name to which messages are published. Kafka retains messages for a configurable period.</li>
                        </ul>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>System Comparisons</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="rabbitmq" className="w-full">
                            <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="rabbitmq">RabbitMQ</TabsTrigger>
                                <TabsTrigger value="kafka">Kafka</TabsTrigger>
                                <TabsTrigger value="pubsub">Cloud Pub/Sub</TabsTrigger>
                            </TabsList>
                            <TabsContent value="rabbitmq" className="pt-4">
                                <h3 className="font-semibold text-lg">RabbitMQ: The Smart Broker</h3>
                                <p className="text-muted-foreground mt-2">A traditional message broker that provides complex routing logic. Great for fine-grained control over message delivery.</p>
                                <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                    <li><strong>Protocol:</strong> AMQP (Advanced Message Queuing Protocol).</li>
                                    <li><strong>Pattern:</strong> Smart broker, dumb consumer. The broker handles routing messages to specific queues.</li>
                                    <li><strong>Use Cases:</strong> Background jobs, task queues, and scenarios requiring complex routing.</li>
                                </ul>
                            </TabsContent>
                            <TabsContent value="kafka" className="pt-4">
                                <h3 className="font-semibold text-lg">Apache Kafka: The Distributed Log</h3>
                                <p className="text-muted-foreground mt-2">A distributed streaming platform. It's more than a message queue; it's a durable log of events.</p>
                                <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                    <li><strong>Protocol:</strong> Custom binary protocol over TCP.</li>
                                    <li><strong>Pattern:</strong> Dumb broker, smart consumer. Consumers are responsible for tracking their position (offset) in the log.</li>
                                    <li><strong>Use Cases:</strong> Real-time analytics, event sourcing, data pipelines, and streaming applications.</li>
                                </ul>
                            </TabsContent>
                            <TabsContent value="pubsub" className="pt-4">
                                <h3 className="font-semibold text-lg">Google Cloud Pub/Sub: The Managed Service</h3>
                                <p className="text-muted-foreground mt-2">A fully-managed, scalable messaging service from Google Cloud.</p>
                                <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                    <li><strong>Protocol:</strong> HTTP/gRPC.</li>
                                    <li><strong>Pattern:</strong> Provides at-least-once message delivery and allows for both push and pull subscriptions.</li>
                                    <li><strong>Use Cases:</strong> Decoupling services in a cloud-native architecture, event-driven systems, and reliable, scalable asynchronous processing.</li>
                                </ul>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Node.js Producer & Consumer Example</CardTitle>
                        <CardDescription>This example uses Node.js's built-in EventEmitter to simulate a message broker for simplicity.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold mb-2">Producer</h4>
                            <CodeBlock lang="javascript" code={producerCode} />
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Consumer</h4>
                            <CodeBlock lang="javascript" code={consumerCode} />
                        </div>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Testing and Debugging</CardTitle>
                        <CardDescription>Strategies for ensuring your messaging components are reliable.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="testing" className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="testing">Unit Testing</TabsTrigger>
                                <TabsTrigger value="debugging">Debugging</TabsTrigger>
                            </TabsList>
                             <TabsContent value="testing" className="pt-4">
                                <h3 className="font-semibold text-lg">Unit Testing Strategies</h3>
                                <p className="text-muted-foreground mt-2">To test producers and consumers in isolation, you can mock the message broker.</p>
                                <div className="grid md:grid-cols-2 gap-6 mt-4">
                                    <div>
                                        <h4 className="font-semibold mb-2">Testing a Producer</h4>
                                        <CodeBlock lang="javascript" code={testingProducerCode} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-2">Testing a Consumer</h4>
                                        <CodeBlock lang="javascript" code={testingConsumerCode} />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="debugging" className="pt-4">
                                <h3 className="font-semibold text-lg">Debugging Tips</h3>
                                 <Alert>
                                    <Terminal className="h-4 w-4" />
                                    <AlertTitle>Key Debugging Questions</AlertTitle>
                                    <AlertDescription>
                                        <ul className="list-disc pl-5 space-y-1">
                                            <li><strong>Is the message being published?</strong> Add logs in the producer right before it sends the message. Check exchange/topic configurations.</li>
                                            <li><strong>Is the message being consumed?</strong> Add logs at the very beginning of your consumer's message handler. Verify it's subscribed to the correct queue/topic.</li>
                                            <li><strong>Is the message format correct?</strong> Ensure the producer is serializing (e.g., to JSON) and the consumer is deserializing correctly. Mismatched data structures are a common bug.</li>
                                            <li><strong>Are there connection issues?</strong> Check broker URLs, credentials, and firewall rules. Most client libraries emit 'error' or 'disconnect' events you can listen for.</li>
                                            <li><strong>Is the message being acknowledged?</strong> In systems like RabbitMQ, unacknowledged messages may be redelivered. Ensure you're acknowledging messages after successful processing.</li>
                                        </ul>
                                    </AlertDescription>
                                </Alert>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
