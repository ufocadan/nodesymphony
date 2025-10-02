import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Cpu, Database, ToyBrick, Waypoints } from "lucide-react";

const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 z-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-headline text-xl font-bold">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
              <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M2 7L12 12M12 22V12M22 7L12 12M17 4.5L7 9.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
            <span>Node Symphony</span>
          </Link>
          <Button asChild>
            <Link href="/dashboard">
              Launch App <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative py-20 md:py-32">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground">
                Orchestrate the Power of Node.js
              </h1>
              <p className="mt-6 text-lg md:text-xl text-muted-foreground">
                An interactive playground to visualize, understand, and master core Node.js concepts from the event loop to advanced database operations.
              </p>
              <div className="mt-8">
                <Button size="lg" asChild variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/dashboard">
                    Start Exploring <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-semibold">Core Features</h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Dive deep into the mechanisms that make Node.js a powerhouse for backend development.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon={<Cpu className="h-8 w-8 text-primary" />}
                title="Event Loop Orchestration"
                description="Visualize how async/await, Promises, and callbacks are handled by the Node.js event loop."
              />
              <FeatureCard
                icon={<Waypoints className="h-8 w-8 text-primary" />}
                title="Data Stream Harmonizer"
                description="Process data efficiently with Streams and Buffers for high-performance applications."
              />
              <FeatureCard
                icon={<ToyBrick className="h-8 w-8 text-primary" />}
                title="REST API Conductor"
                description="Build and interact with a RESTful API using modern best practices."
              />
              <FeatureCard
                icon={<Database className="h-8 w-8 text-primary" />}
                title="Database Maestro"
                description="Master PostgreSQL with CRUD, JOINs, and query optimization techniques."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground border-t">
        <p>&copy; {new Date().getFullYear()} Node Symphony. Built to demystify Node.js.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-lg bg-background shadow-md hover:shadow-lg transition-shadow border">
      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
        {icon}
      </div>
      <h3 className="font-headline text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
