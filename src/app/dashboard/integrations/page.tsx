import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Webhook, Rss, ShieldCheck, RefreshCw } from "lucide-react";

const webhookHandlerCode = `// pages/api/webhooks/github.js
import { buffer } from 'micro';
import crypto from 'crypto';

export const config = {
  api: {
    bodyParser: false, // We need the raw body to verify the signature
  },
};

const GITHUB_WEBHOOK_SECRET = process.env.GITHUB_WEBHOOK_SECRET;

const verifySignature = (req, body) => {
  const signature = req.headers['x-hub-signature-256'];
  const hmac = crypto.createHmac('sha256', GITHUB_WEBHOOK_SECRET);
  const digest = 'sha256=' + hmac.update(body).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest));
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).setHeader('Allow', 'POST').send('Method Not Allowed');
  }

  const rawBody = await buffer(req);

  if (!verifySignature(req, rawBody)) {
    return res.status(401).send('Invalid signature');
  }

  const event = JSON.parse(rawBody.toString());

  // Process the event (e.g., a 'push' event)
  console.log('Received GitHub event:', event.ref);
  // Add logic to trigger a deployment, send a notification, etc.
  
  res.status(200).json({ status: 'success' });
}
`;

const apiFetchCode = `// lib/api/github.js
import axios from 'axios';

const GITHUB_API_TOKEN = process.env.GITHUB_API_TOKEN;

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    'Authorization': \`Bearer \${GITHUB_API_TOKEN}\`,
    'Accept': 'application/vnd.github.v3+json',
  },
});

export async function getRepoCommits(owner, repo) {
  try {
    const response = await githubApi.get(\`/repos/\${owner}/\${repo}/commits\`);
    return response.data;
  } catch (error) {
    console.error(\`Failed to fetch commits for \${owner}/\${repo}:\`, error.message);
    // In a real app, you'd have more robust error handling
    throw new Error('Could not fetch repository commits.');
  }
}
`;

const retryLogicCode = `async function fetchWithRetry(url, options, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        // For 5xx errors, we should retry. For 4xx, we probably shouldn't.
        if (response.status >= 500) {
          throw new Error(\`Server error: \${response.status}\`);
        }
        // Handle non-retriable client errors
        return { success: false, data: await response.json(), status: response.status };
      }
      return { success: true, data: await response.json(), status: response.status };
    } catch (error) {
      console.log(\`Attempt \${i + 1} failed. Retrying in \${delay / 1000}s...\`);
      if (i < retries - 1) {
        await new Promise(res => setTimeout(res, delay));
        delay *= 2; // Exponential backoff
      } else {
        throw new Error(\`All \${retries} attempts failed. Last error: \${error.message}\`);
      }
    }
  }
}

// Usage example:
// fetchWithRetry('https://api.example.com/data')
//   .then(result => console.log(result))
//   .catch(err => console.error(err));
`;


export default function IntegrationsPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">API Integrations & Webhooks</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Connect your application to the outside world by consuming third-party APIs and handling incoming webhooks.
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Webhook className="h-8 w-8 text-primary" />
                            <CardTitle>Handling Incoming Webhooks</CardTitle>
                        </div>
                        <CardDescription>
                            Webhooks are automated messages sent from apps when something happens. They have a message (payload) which is sent to a unique URL in your app.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground mb-4">
                            <li><strong>Asynchronous:</strong> Webhooks are a way for services to notify you of events asynchronously (e.g., a user unsubscribes from a newsletter, a payment succeeds).</li>
                            <li><strong>Payload:</strong> They deliver a data payload (usually JSON) via an HTTP POST request to a URL you provide.</li>
                            <li><strong>Idempotency:</strong> Your webhook handler should be idempotent, meaning it can safely handle the same event multiple times. Services may resend webhooks if they don't receive a success response (2xx).</li>
                        </ul>
                         <Alert>
                            <ShieldCheck className="h-4 w-4" />
                            <AlertTitle>Security is Paramount</AlertTitle>
                            <AlertDescription>
                                Always validate incoming webhooks to ensure they are from the expected source. Most services provide a secret key that you can use to verify a signature sent in the request headers.
                            </AlertDescription>
                        </Alert>
                        <h4 className="font-semibold mb-2 mt-4">Example: A GitHub Webhook Handler</h4>
                        <CodeBlock lang="javascript" code={webhookHandlerCode} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Rss className="h-8 w-8 text-primary" />
                            <CardTitle>Consuming Third-Party APIs</CardTitle>
                        </div>
                        <CardDescription>
                            Fetching data from external services is a common requirement for modern applications.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground mb-4">When integrating with a third-party API, it's best practice to create a dedicated client or service module to encapsulate the logic. This makes your code cleaner, easier to test, and isolates dependencies.</p>
                         <h4 className="font-semibold mb-2">Best Practices</h4>
                         <ul className="list-disc pl-5 space-y-2 text-muted-foreground mb-4">
                            <li><strong>Isolate Logic:</strong> Create a dedicated service or wrapper for each external API you interact with.</li>
                            <li><strong>Handle Credentials Securely:</strong> Store API keys, tokens, and other secrets in environment variables. Never hard-code them in your source code.</li>
                            <li><strong>Centralized Configuration:</strong> Use a library like `axios` to create a pre-configured instance with the base URL and common headers.</li>
                        </ul>
                        <h4 className="font-semibold mb-2">Example: GitHub API Client with Axios</h4>
                        <CodeBlock lang="javascript" code={apiFetchCode} />
                    </CardContent>
                </Card>
                
                 <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <RefreshCw className="h-8 w-8 text-primary" />
                            <CardTitle>Resilience: Retry Mechanisms & Error Handling</CardTitle>
                        </div>
                        <CardDescription>
                           Network requests can fail. Building resilient systems means anticipating and handling these failures gracefully.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Alert>
                            <AlertTitle>Strategies for Robust Integrations</AlertTitle>
                            <AlertDescription>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Retries:</strong> For transient errors (like a 503 Service Unavailable or a network timeout), it's often effective to retry the request.</li>
                                    <li><strong>Exponential Backoff:</strong> When retrying, don't hammer the API. Wait for a short period and exponentially increase the delay between each subsequent retry. This gives the service time to recover.</li>
                                    <li><strong>Circuit Breaker:</strong> For more critical integrations, a circuit breaker pattern can prevent your application from repeatedly trying to call a service that is known to be failing. After a certain number of failures, the "circuit opens," and requests fail immediately without even trying to contact the service.</li>
                                    <li><strong>Timeouts:</strong> Never let a request hang indefinitely. Always configure a reasonable timeout.</li>
                                </ul>
                            </AlertDescription>
                        </Alert>
                         <h4 className="font-semibold mb-2 mt-4">Example: `fetch` with Exponential Backoff</h4>
                         <CodeBlock lang="javascript" code={retryLogicCode} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
