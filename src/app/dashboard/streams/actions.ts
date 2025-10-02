"use server";

import { Readable } from 'stream';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function processTextStream(formData: FormData) {
  const text = formData.get('text-input') as string;

  if (!text) {
    return;
  }

  let uppercaseText = '';
  let wordCount = 0;
  let charCount = 0;

  // Create a Readable stream from the input text
  const readableStream = new Readable();
  readableStream.push(text);
  readableStream.push(null); // Signal the end of the stream

  const processStream = new Promise<void>((resolve, reject) => {
    readableStream.on('data', (chunk) => {
      const chunkString = chunk.toString();
      
      // Buffers and character count
      charCount += chunkString.length;
      
      // Transformation (uppercase)
      uppercaseText += chunkString.toUpperCase();

      // Aggregation (word count)
      const words = chunkString.trim().split(/\s+/).filter(Boolean);
      wordCount += words.length;
    });

    readableStream.on('end', () => {
      resolve();
    });

    readableStream.on('error', (err) => {
      reject(err);
    });
  });

  await processStream;

  // In a real app, you might save this to a DB or file.
  // Here we'll redirect to a results page (or re-render with results).
  // For simplicity, we'll just log and prepare for a toast message.
  // We can't easily return data to the same page without more complex state management.
  // A redirect with query params is a simple pattern.
  
  const params = new URLSearchParams({
    charCount: charCount.toString(),
    wordCount: wordCount.toString(),
    preview: uppercaseText.slice(0, 100)
  });

  revalidatePath('/dashboard/streams'); // Not strictly necessary with redirect, but good practice
  redirect(`/dashboard/streams/results?${params.toString()}`);
}
