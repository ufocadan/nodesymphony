"use client";

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function StreamResultsPage() {
    const searchParams = useSearchParams();

    const charCount = searchParams.get('charCount');
    const wordCount = searchParams.get('wordCount');
    const preview = searchParams.get('preview');

    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Stream Processing Results</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    The text was successfully processed on the server using a Node.js stream.
                </p>
            </div>

            <Card className="w-full max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Analysis Complete</CardTitle>
                    <CardDescription>Here are the results of the stream processing:</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-muted/50 rounded-md">
                        <span className="font-medium">Character Count:</span>
                        <span className="font-bold font-mono text-lg text-primary">{charCount ?? 'N/A'}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted/50 rounded-md">
                        <span className="font-medium">Word Count:</span>
                        <span className="font-bold font-mono text-lg text-primary">{wordCount ?? 'N/A'}</span>
                    </div>
                    <div>
                        <h4 className="font-medium mb-2">Transformed Preview (Uppercase):</h4>
                        <p className="p-3 bg-muted/50 rounded-md font-code break-words text-sm">
                            {preview ? `${preview}...` : 'N/A'}
                        </p>
                    </div>

                    <div className="pt-4 flex justify-center">
                        <Button asChild variant="outline">
                            <Link href="/dashboard/streams">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Process Another
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
