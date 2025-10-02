import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TestTube, FlaskConical, Beaker, CheckCircle } from "lucide-react";

const unitTestExample = `// utils/sum.js
export const sum = (a, b) => a + b;

// utils/sum.test.js
import { sum } from './sum';

describe('sum', () => {
  it('should add two positive numbers correctly', () => {
    expect(sum(1, 2)).toBe(3);
  });

  it('should work with negative numbers', () => {
    expect(sum(-1, -5)).toBe(-6);
  });
});
`;

const apiIntegrationTestExample = `const request = require('supertest');
const app = require('../app'); // Assuming your Express app is exported

describe('GET /api/tasks', () => {
  it('should respond with a 200 status code and an array of tasks', async () => {
    const response = await request(app)
      .get('/api/tasks')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });
});

describe('POST /api/tasks', () => {
  it('should create a new task', async () => {
    const newTask = { title: 'Write integration tests' };
    const response = await request(app)
      .post('/api/tasks')
      .send(newTask)
      .expect(201);

    expect(response.body.title).toBe(newTask.title);
    expect(response.body.completed).toBe(false);
  });
});
`;

const testCoverageExample = `----------|---------|----------|---------|---------|-------------------
File      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------|---------|----------|---------|---------|-------------------
All files |   85.71 |       50 |   66.67 |   85.71 |
 app.js   |   85.71 |       50 |   66.67 |   85.71 | 18-20
----------|---------|----------|---------|---------|-------------------
`;

export default function TestingPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Testing Test-tube</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Master the art of testing in Node.js. Explore unit tests, integration tests, and best practices for building reliable and robust applications.
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <TestTube className="h-8 w-8 text-primary" />
                            <CardTitle>The Importance of Testing</CardTitle>
                        </div>
                        <CardDescription>Why writing automated tests is a cornerstone of professional software development.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            <li><strong>Confidence in Changes:</strong> A good test suite acts as a safety net, allowing you to refactor code or add new features without fear of breaking existing functionality.</li>
                            <li><strong>Improved Code Quality:</strong> Writing testable code often leads to better-designed, more modular, and loosely coupled systems.</li>
                            <li><strong>Living Documentation:</strong> Tests describe how individual parts of your system are supposed to work, serving as up-to-date documentation.</li>
                            <li><strong>Faster Debugging:</strong> When a well-written test fails, it points directly to the source of the problem, significantly reducing debugging time.</li>
                        </ul>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <FlaskConical className="h-8 w-8 text-primary" />
                            <CardTitle>Unit Testing</CardTitle>
                        </div>
                        <CardDescription>
                            Testing individual functions or components in isolation from the rest of the application.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-4">Unit tests are fast, simple, and form the foundation of your testing pyramid. They verify that a specific piece of logic works as expected. We'll use Jest for our examples.</p>
                        <h4 className="font-semibold mb-2">Example: Testing a Simple Function</h4>
                        <CodeBlock lang="javascript" code={unitTestExample} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Beaker className="h-8 w-8 text-primary" />
                            <CardTitle>Integration Testing</CardTitle>
                        </div>
                        <CardDescription>
                            Testing how multiple components work together. This often involves testing API endpoints, database interactions, or communication between services.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-muted-foreground mb-4">Integration tests are slower and more complex than unit tests, but they are crucial for verifying that the system as a whole functions correctly. Here we use `supertest` to test our REST API endpoints.</p>
                         <h4 className="font-semibold mb-2">Example: Testing API Endpoints</h4>
                        <CodeBlock lang="javascript" code={apiIntegrationTestExample} />
                    </CardContent>
                </Card>
                
                 <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <CheckCircle className="h-8 w-8 text-primary" />
                            <CardTitle>Test Coverage and Best Practices</CardTitle>
                        </div>
                        <CardDescription>
                           Writing effective tests and understanding what's missing.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Alert>
                            <AlertTitle>What is Test Coverage?</AlertTitle>
                            <AlertDescription>
                                <p>Test coverage is a metric that measures the percentage of your code that is executed during your tests. While 100% coverage doesn't guarantee your code is bug-free, low coverage is a clear sign that significant parts of your application are untested.</p>
                                <h4 className="font-semibold mt-4 mb-2">Example Coverage Report (from Jest)</h4>
                                <CodeBlock lang="text" code={testCoverageExample} />
                                <p className="mt-2 text-xs">This report shows that lines 18-20 in `app.js` are not being executed by any test, indicating a gap in testing.</p>
                            </AlertDescription>
                        </Alert>
                         <h4 className="font-semibold mt-6 mb-2">Identifying Missing Tests & Best Practices</h4>
                         <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            <li><strong>Test the "Happy Path":</strong> Ensure your code works as expected with valid inputs.</li>
                            <li><strong>Test Edge Cases:</strong> What happens with empty inputs, nulls, zeros, or very large numbers?</li>
                            <li><strong>Test Error Handling:</strong> Does your code fail gracefully? For an API, does it return the correct error code (e.g., 400 for bad input, 404 for not found)?</li>
                            <li><strong>Focus on Business Logic:</strong> Don't test language features or library internals. Test what your application is supposed to do.</li>
                            <li><strong>Aim for Readability:</strong> A test should be easy to understand. The name of the test should clearly state what it's testing and what the expected outcome is.</li>
                         </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
