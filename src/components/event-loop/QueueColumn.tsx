import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface QueueColumnProps {
  title: string;
  children: React.ReactNode;
}

export function QueueColumn({ title, children }: QueueColumnProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg font-headline text-center">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow p-2 space-y-2">
        {children}
      </CardContent>
    </Card>
  );
}
