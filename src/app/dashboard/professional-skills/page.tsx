
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Star, Users, Lightbulb, UserCheck, CheckCircle } from "lucide-react";

export default function ProfessionalSkillsPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Professional Skills Architect</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Beyond code: Learn to articulate your impact, lead effectively, collaborate seamlessly, and solve problems with a structured approach.
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Star className="h-8 w-8 text-primary" />
                            <CardTitle>The STAR Method: Articulating Your Accomplishments</CardTitle>
                        </div>
                        <CardDescription>
                            A structured way to answer behavioral interview questions by providing concrete examples of your experience.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <h4 className="font-semibold">S - Situation</h4>
                                <p className="text-muted-foreground">Describe the context. What project were you working on? What was the team's goal?</p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold">T - Task</h4>
                                <p className="text-muted-foreground">What was your specific responsibility in that situation? What task were you assigned?</p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold">A - Action</h4>
                                <p className="text-muted-foreground">What steps did you take to address the task? Describe your personal contribution.</p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold">R - Result</h4>
                                <p className="text-muted-foreground">What was the outcome of your actions? Quantify the impact if possible (e.g., reduced latency by 15%, improved test coverage from 60% to 85%).</p>
                            </div>
                        </div>
                         <Alert className="mt-6">
                            <AlertTitle>Example: Applying the STAR Method</AlertTitle>
                            <AlertDescription>
                                <p className="mb-2"><strong>Question:</strong> "Tell me about a time you improved an application's performance."</p>
                                <p><strong>Situation:</strong> "In our Node Symphony project, the 'Live API Demonstration' component was fetching all tasks every time a single task was updated or added, causing noticeable UI lag on the `/dashboard/api-docs` page."</p>
                                <p><strong>Task:</strong> "My task was to improve the component's responsiveness by implementing a more optimistic UI update strategy."</p>
                                <p><strong>Action:</strong> "I used React's `useOptimistic` hook. When a user adds, deletes, or toggles a task, I immediately update the local state to reflect the expected outcome. This makes the UI feel instantaneous. The actual API request happens in the background. If the request fails, the hook automatically reverts the UI to its previous state, ensuring consistency."</p>
                                <p><strong>Result:</strong> "This change completely eliminated the perceived lag, improving the user experience. It also made the code cleaner by separating the optimistic update logic from the API-calling logic, making it easier to maintain."</p>
                            </AlertDescription>
                        </Alert>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <UserCheck className="h-8 w-8 text-primary" />
                            <CardTitle>Leadership & Teamwork</CardTitle>
                        </div>
                        <CardDescription>
                            Driving projects forward and amplifying the team's success through collaboration.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h4 className="font-semibold flex items-center gap-2 mb-2"><Users className="h-5 w-5" /> Fostering Effective Teamwork</h4>
                             <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                <li><strong>Clear Communication:</strong> Actively listen during discussions and clearly articulate your ideas. Use tools like Miro for visual collaboration during planning, as discussed in the "Prototyping" section.</li>
                                <li><strong>Constructive Code Reviews:</strong> When reviewing code, focus on the "why." Explain your suggestions and be open to discussion. Aim to teach and learn, not just to find faults. Frame feedback kindly: "What do you think about trying this approach to simplify the logic?" instead of "This is wrong."</li>
                                <li><strong>Shared Ownership:</strong> While individuals may lead features, the entire team owns the codebase. Be willing to help teammates and share knowledge about different parts of the system.</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold flex items-center gap-2 mb-2"><CheckCircle className="h-5 w-5" /> Demonstrating Leadership (at any level)</h4>
                             <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                <li><strong>Taking Ownership:</strong> Don't just complete your assigned task; own the outcome. For example, if you're building the "Testing" page, you also consider how it fits into the overall user journey and its long-term maintenance.</li>
                                <li><strong>Mentoring Others:</strong> Share what you've learned. If you master the `useOptimistic` hook, offer to explain it to a teammate or document the pattern for the team's knowledge base.</li>
                                <li><strong>Driving Initiatives:</strong> See a problem? Propose a solution. If you notice the CI/CD pipeline is slow, research ways to improve Docker layer caching and present your findings to the team. You don't need a title to be a leader.</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Lightbulb className="h-8 w-8 text-primary" />
                            <CardTitle>A Framework for Problem-Solving</CardTitle>
                        </div>
                        <CardDescription>
                           A structured approach to tackling any technical challenge, from a simple bug to a complex architectural decision.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-decimal pl-5 space-y-4 text-muted-foreground">
                            <li>
                                <strong>Define the Problem Clearly</strong>
                                <p className="font-normal">What is the exact issue? Reproduce it consistently. "The task list doesn't update after deleting a task" is better than "Tasks are broken." Use browser dev tools and server logs to gather initial data.</p>
                            </li>
                             <li>
                                <strong>Investigate & Isolate</strong>
                                <p className="font-normal">Form a hypothesis. "I think the API call is failing." or "I suspect the client-side state isn't being updated." Use debugging tools, add log statements, or write a failing test to prove or disprove your hypothesis. This narrows down the search area.</p>
                            </li>
                             <li>
                                <strong>Brainstorm Solutions</strong>
                                <p className="font-normal">Once you know the root cause, list potential solutions. For a state update issue, options could be: refetching all data, manually removing the item from the local state, or using a more advanced state management library.</p>
                            </li>
                             <li>
                                <strong>Evaluate and Choose a Solution</strong>
                                <p className="font-normal">Consider the trade-offs. Refetching is simple but inefficient. Manual updates are fast but can be complex. Choose the solution that best fits the project's constraints (time, complexity, performance requirements).</p>
                            </li>
                             <li>
                                <strong>Implement and Verify</strong>
                                <p className="font-normal">Write the code for your chosen solution. Most importantly, verify that it fixes the original problem and hasn't introduced any new bugs (regressions). This is where having a good test suite is invaluable.</p>
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
