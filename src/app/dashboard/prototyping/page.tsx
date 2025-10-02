import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BrainCircuit, Users, MessageSquare, Check, Palette, ClipboardCheck, Scale, DraftingCompass } from "lucide-react";

export default function PrototypingPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Prototyping & Design</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    From initial idea to polished product. Learn about collaborative design processes and the art of effective mock reviews.
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <DraftingCompass className="h-8 w-8 text-primary" />
                            <CardTitle>Collaborative Design with Whiteboarding & Miro</CardTitle>
                        </div>
                        <CardDescription>
                            Visualizing ideas collectively is the fastest way to align teams and uncover potential issues before writing a single line of code.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-4">Tools like physical whiteboards or digital platforms like Miro are essential for brainstorming, mapping user flows, and architecting systems. They create a shared space for creativity and problem-solving.</p>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-muted/50 p-4 rounded-lg">
                                <h4 className="font-semibold flex items-center gap-2 mb-2"><BrainCircuit className="h-5 w-5" />Brainstorming</h4>
                                <p className="text-sm text-muted-foreground">Quickly generate and connect ideas without constraints. Use sticky notes, drawings, and free-form text to explore possibilities.</p>
                            </div>
                            <div className="bg-muted/50 p-4 rounded-lg">
                                <h4 className="font-semibold flex items-center gap-2 mb-2"><Users className="h-5 w-5" />User Flow Mapping</h4>
                                <p className="text-sm text-muted-foreground">Visualize the step-by-step journey a user takes to complete a task. This helps identify pain points and streamline the user experience.</p>
                            </div>
                            <div className="bg-muted/50 p-4 rounded-lg">
                                <h4 className="font-semibold flex items-center gap-2 mb-2"><Scale className="h-5 w-5" />System Architecture</h4>
                                <p className="text-sm text-muted-foreground">Sketch out how different components of your application (frontend, backend, databases, APIs) will interact. This is crucial for microservices and complex systems.</p>
                            </div>
                             <div className="bg-muted/50 p-4 rounded-lg">
                                <h4 className="font-semibold flex items-center gap-2 mb-2"><ClipboardCheck className="h-5 w-5" />Low-Fidelity Mockups</h4>
                                <p className="text-sm text-muted-foreground">Create simple wireframes to define the layout and structure of a user interface. Focus on function over form at this stage.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Palette className="h-8 w-8 text-primary" />
                            <CardTitle>Best Practices for Mock Reviews</CardTitle>
                        </div>
                        <CardDescription>
                            Mock reviews are where designs are refined. Conducting them effectively is key to building a product users love.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                         <Alert>
                            <AlertTitle>The Goal of a Mock Review</AlertTitle>
                            <AlertDescription>
                                The primary goal is not to criticize, but to collaboratively improve the design. It's about ensuring the proposed solution effectively solves the user's problem and aligns with business goals.
                            </AlertDescription>
                        </Alert>
                        <div>
                            <h4 className="font-semibold mb-2">For the Presenter: Setting the Stage</h4>
                             <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                <li><strong>Provide Context:</strong> Start by clearly stating the problem you are trying to solve. What is the user's goal? What are the business requirements?</li>
                                <li><strong>Define the Scope:</strong> Be clear about what you are looking for feedback on. Is it the overall user flow, the visual design, or the copy? This focuses the conversation.</li>
                                <li><strong>Guide the Narrative:</strong> Walk reviewers through the user journey. Don't just show static screens; tell the story of how a user interacts with the design.</li>
                                <li><strong>Be Open and Curious:</strong> Your role is to listen and understand, not to defend. Ask clarifying questions to dig deeper into the feedback.</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">For the Reviewer: Giving Constructive Feedback</h4>
                             <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                <li><strong>Think Like a User:</strong> Put yourself in the user's shoes. Is the flow intuitive? Is the information clear? Where might you get confused?</li>
                                <li><strong>Focus on the "Why":</strong> Instead of saying "I don't like that button," try "I'm concerned that the button's placement might make it hard for users to find. What if we tried...?". Explain the reasoning behind your feedback.</li>
                                <li><strong>Distinguish Subjectivity:</strong> Differentiate between personal taste ("I prefer blue") and objective usability issues ("This text is hard to read because of low contrast").</li>
                                <li><strong>Offer Solutions, But Don't Prescribe:</strong> It's helpful to suggest alternatives, but be open to the possibility that there are other solutions. Frame them as ideas, not commands.</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
