import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Shield, KeyRound, Lock, ServerCrash, ShieldCheck } from "lucide-react";

const jwtCreationCode = `const jwt = require('jsonwebtoken');

const payload = { 
  userId: '12345', 
  roles: ['user', 'reader'] 
};
const secretKey = 'YOUR_SUPER_SECRET_KEY'; // Should be from environment variables
const options = { expiresIn: '1h' };

// Create a token
const token = jwt.sign(payload, secretKey, options);
console.log('Generated JWT:', token);

// Verify a token
try {
  const decoded = jwt.verify(token, secretKey);
  console.log('Decoded Payload:', decoded);
} catch (err) {
  console.error('Invalid token');
}
`;

const oauth2ExampleCode = `// Simplified Express route for initiating OAuth2 with a provider like Google
app.get('/auth/google', (req, res) => {
  const authUrl = 'https://accounts.google.com/o/oauth2/v2/auth?' +
    'response_type=code&' +
    'client_id=YOUR_CLIENT_ID&' +
    'scope=openid%20email%20profile&' +
    'redirect_uri=http://localhost:3000/auth/google/callback';
  
  res.redirect(authUrl);
});

// Callback route where the user is redirected after authentication
app.get('/auth/google/callback', async (req, res) => {
  const { code } = req.query;

  // Exchange authorization code for an access token
  // const tokenResponse = await axios.post('https://oauth2.googleapis.com/token', { ... });
  // const accessToken = tokenResponse.data.access_token;

  // Use access token to fetch user profile
  // const userProfile = await axios.get('https://www.googleapis.com/oauth2/v2/userinfo', { ... });

  // Create a session or JWT for your app
  res.send('Successfully authenticated!');
});
`;

const rateLimitCode = `const { RateLimiterMemory } = require('rate-limiter-flexible');

const rateLimiter = new RateLimiterMemory({
  points: 100, // 100 requests
  duration: 60, // per 60 seconds (1 minute)
});

const rateLimiterMiddleware = (req, res, next) => {
  rateLimiter.consume(req.ip)
    .then(() => {
      next(); // Request allowed
    })
    .catch(() => {
      res.status(429).send('Too Many Requests'); // Request blocked
    });
};

// Apply to all routes
// app.use(rateLimiterMiddleware);

// Or apply to a specific route
// app.post('/api/login', rateLimiterMiddleware, (req, res) => { ... });
`;

const validationCode = `const { z } = require('zod');

// Define a schema for user signup
const signupSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters long" }),
  name: z.string().min(2, { message: "Name is required" }),
});

app.post('/signup', (req, res) => {
  try {
    // Parse and validate the request body
    const validatedData = signupSchema.parse(req.body);
    
    // If validation succeeds, proceed with user creation...
    // createUser(validatedData);

    res.status(201).send({ message: 'User created successfully' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Send a 400 Bad Request with validation errors
      res.status(400).json({ errors: error.flatten().fieldErrors });
    } else {
      // Handle other unexpected errors
      res.status(500).send('Internal Server Error');
    }
  }
});
`;

const errorHandlingCode = `// 1. Central Error Handling Middleware (place this at the end of your middleware stack)
function errorHandler(err, req, res, next) {
  console.error(err.stack); // Log the error for debugging

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Something went wrong!';

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
  });
}
app.use(errorHandler);

// 2. Custom Error Class
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = \`\${statusCode}\`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; // Mark as a predictable, operational error
    Error.captureStackTrace(this, this.constructor);
  }
}

// 3. Usage in a route
app.get('/users/:id', (req, res, next) => {
  const user = findUserById(req.params.id);
  if (!user) {
    // Pass the error to the next middleware in the chain (our errorHandler)
    return next(new AppError('No user found with that ID', 404));
  }
  res.json(user);
});
`;

export default function SecurityPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Security Sentinel</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Explore fundamental security practices for building robust and safe Node.js applications.
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <KeyRound className="h-8 w-8 text-primary" />
                            <CardTitle>Authentication with JWT</CardTitle>
                        </div>
                        <CardDescription>
                            JSON Web Tokens (JWT) are a compact, URL-safe means of representing claims to be transferred between two parties.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground mb-4">
                            <li><strong>Stateless:</strong> The server does not need to store session state. The token contains all necessary user information.</li>
                            <li><strong>Structure:</strong> A JWT consists of three parts separated by dots: Header, Payload, and Signature.</li>
                            <li><strong>Signature:</strong> The signature is used to verify that the sender of the JWT is who it says it is and to ensure that the message wasn't changed along the way.</li>
                        </ul>
                        <h4 className="font-semibold mb-2">Example: Creating & Verifying a JWT</h4>
                        <CodeBlock lang="javascript" code={jwtCreationCode} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Lock className="h-8 w-8 text-primary" />
                            <CardTitle>Authorization with OAuth 2.0</CardTitle>
                        </div>
                        <CardDescription>
                            OAuth 2.0 is an authorization framework that enables applications to obtain limited access to user accounts on an HTTP service.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground mb-4">It delegates user authentication to the service that hosts the user account, and authorizes third-party applications to access the user account. It's not an authentication protocol itself, but is often used in conjunction with protocols like OpenID Connect (OIDC) for authentication.</p>
                         <h4 className="font-semibold mb-2">Example: Conceptual OAuth2 Flow</h4>
                        <CodeBlock lang="javascript" code={oauth2ExampleCode} />
                    </CardContent>
                </Card>
                
                <div className="grid md:grid-cols-2 gap-8">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <ShieldCheck className="h-6 w-6 text-primary" />
                                <CardTitle>Input Validation</CardTitle>
                            </div>
                            <CardDescription>Never trust user input. Always validate and sanitize.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <p className="text-sm text-muted-foreground mb-2">Validating incoming data is the first line of defense against many common vulnerabilities, including XSS, SQL Injection, and NoSQL Injection. Use a schema-based validation library like Zod or Joi.</p>
                            <CodeBlock lang="javascript" code={validationCode} />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                             <div className="flex items-center gap-4">
                                <Shield className="h-6 w-6 text-primary" />
                                <CardTitle>Rate Limiting</CardTitle>
                            </div>
                            <CardDescription>Protect your API from abuse and denial-of-service attacks.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <p className="text-sm text-muted-foreground mb-2">Rate limiting restricts the number of requests a user can make in a given time period. This is crucial for API stability, security, and fair usage.</p>
                           <CodeBlock lang="javascript" code={rateLimitCode} />
                        </CardContent>
                    </Card>
                </div>
                 <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <ServerCrash className="h-8 w-8 text-primary" />
                            <CardTitle>Centralized Error Handling</CardTitle>
                        </div>
                        <CardDescription>
                           Create a consistent and secure way to handle all errors in your application.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Alert>
                            <AlertTitle>Error Handling Best Practices</AlertTitle>
                            <AlertDescription>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Centralized Middleware:</strong> Use a single middleware function to catch all errors, preventing sensitive stack traces from leaking to the client.</li>
                                    <li><strong>Distinguish Error Types:</strong> Differentiate between operational errors (e.g., invalid input, resource not found), which are expected, and programmer errors (e.g., bug in the code).</li>
                                    <li><strong>Custom Error Classes:</strong> Create custom error classes to attach status codes and other metadata, making your error handling logic cleaner.</li>
                                </ul>
                            </AlertDescription>
                        </Alert>
                         <CodeBlock lang="javascript" code={errorHandlingCode} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
