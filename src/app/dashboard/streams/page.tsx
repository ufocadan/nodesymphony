import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { processTextStream } from "./actions";

export default function StreamsPage() {
  return (
    <div className="container mx-auto py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold">Data Stream Harmonizer</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Experience the efficiency of Node.js Streams and Buffers. Input text below and see how a server-side stream can process it without blocking the event loop.
        </p>
      </div>

      <Card className="w-full max-w-4xl mx-auto">
        <form action={processTextStream}>
          <CardHeader>
            <CardTitle>Stream Processor</CardTitle>
            <CardDescription>
              Enter some text. The server will process it as a stream to convert it to uppercase and count words and characters.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="text-input">Your Text</Label>
                <Textarea id="text-input" name="text-input" placeholder="Paste or type your text here..." rows={10} />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit">Process with Stream</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
