import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Package, FileText, Layers, Terminal, Workflow } from "lucide-react";

const dockerfileContent = `
# 1. Base Image: Use an official Node.js image.
# Using a specific version ensures consistency. 'alpine' is a lightweight Linux distribution.
FROM node:18-alpine

# 2. Set Working Directory: Define the working directory inside the container.
# All subsequent commands will run from this path.
WORKDIR /app

# 3. Copy package.json and package-lock.json (or yarn.lock, etc.)
# This is done separately to leverage Docker's layer caching. 
# If these files don't change, Docker won't re-run 'npm install'.
COPY package*.json ./

# 4. Install Dependencies: Install the project dependencies.
RUN npm install

# 5. Copy Application Code: Copy the rest of your application's source code.
COPY . .

# 6. Build the Application: Run the build script defined in package.json.
# This creates an optimized production build in the '.next' directory.
RUN npm run build

# 7. Expose Port: Inform Docker that the container listens on the specified network port at runtime.
# This does NOT actually publish the port.
EXPOSE 3000

# 8. Run Command: The command to execute when the container starts.
# 'npm start' will run the 'next start' script.
CMD ["npm", "start"]
`;

const dockerComposeContent = `
version: '3.8'

services:
  # Define the web service for our Next.js app
  web:
    # Build the image from the Dockerfile in the current directory
    build: .
    # Name the container for easier identification
    container_name: node_symphony_web
    # Map port 3000 on the host to port 3000 in the container
    ports:
      - "3000:3000"
    # Mount the source code directory into the container for development
    # Changes on the host will be reflected in the container without a rebuild.
    # Note: For production, you wouldn't typically mount the source code.
    volumes:
      - .:/app
      # Exclude node_modules to use the ones installed inside the container
      - /app/node_modules
      # Exclude the .next build folder for the same reason
      - /app/.next
    # Set environment variables if needed
    # environment:
    #   - NODE_ENV=development
    #   - DATABASE_URL=...
    # Restart policy
    restart: unless-stopped
`;

const dockerCommands = `
# Build the Docker image from the Dockerfile
# -t tags the image with a name (e.g., my-next-app)
docker build -t node-symphony .

# Run the container from the image
# -p maps the host port 3000 to the container port 3000
# --name gives the running container a specific name
# -d runs the container in detached mode (in the background)
docker run -d -p 3000:3000 --name my-app-container node-symphony

# --- Using Docker Compose ---

# Build and start the services defined in docker-compose.yml
# The -d flag runs them in detached mode
docker-compose up -d --build

# Stop and remove the containers, networks, and volumes
docker-compose down
`;

const cicdPipelineContent = `
name: CI/CD Pipeline for Node Symphony

on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3

      - name: Login to a container registry (e.g., Docker Hub)
        uses: docker/login-action@v3
        with:
          username: \${{ secrets.DOCKER_USERNAME }}
          password: \${{ secrets.DOCKER_PASSWORD }}

      - name: Build and push Docker image
        uses: docker/build-push-action@v5
        with:
          context: .
          push: true
          tags: your-docker-username/node-symphony:latest
          cache-from: type=registry,ref=your-docker-username/node-symphony:buildcache
          cache-to: type=registry,ref=your-docker-username/node-symphony:buildcache,mode=max

      # Add deployment steps here. For example, SSH into a server and pull the new image.
      # - name: Deploy to server
      #   uses: appleboy/ssh-action@master
      #   with:
      #     host: \${{ secrets.SSH_HOST }}
      #     username: \${{ secrets.SSH_USERNAME }}
      #     key: \${{ secrets.SSH_PRIVATE_KEY }}
      #     script: |
      #       docker pull your-docker-username/node-symphony:latest
      #       docker stop my-app-container || true
      #       docker rm my-app-container || true
      #       docker run -d -p 3000:3000 --name my-app-container your-docker-username/node-symphony:latest
`;

export default function DockerPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Docker & Containerization</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Learn how to package and run your Node.js application in isolated containers using Docker for consistent development and deployment environments.
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Package className="h-8 w-8 text-primary" />
                            <CardTitle>Core Docker Concepts</CardTitle>
                        </div>
                        <CardDescription>Understanding the building blocks of containerization.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            <li><strong>Image:</strong> A lightweight, standalone, executable package that includes everything needed to run a piece of software, including the code, a runtime, libraries, environment variables, and config files.</li>
                            <li><strong>Container:</strong> A running instance of an image. It is completely isolated from the host machine and other containers, ensuring the application runs the same way everywhere.</li>
                            <li><strong>Dockerfile:</strong> A text file that contains a series of commands or instructions that Docker uses to build an image.</li>
                            <li><strong>Docker Compose:</strong> A tool for defining and running multi-container Docker applications. With a single command, you can start, stop, and rebuild all the services defined in a configuration file.</li>
                            <li><strong>Volume:</strong> A mechanism for persisting data generated by and used by Docker containers. Volumes are managed by Docker and are the preferred way to handle persistent storage.</li>
                        </ul>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <FileText className="h-8 w-8 text-primary" />
                            <CardTitle>Sample Dockerfile for a Next.js App</CardTitle>
                        </div>
                        <CardDescription>
                            This `Dockerfile` outlines the steps to build a production-ready container for our Node.js application.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <CodeBlock lang="dockerfile" code={dockerfileContent} />
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Layers className="h-8 w-8 text-primary" />
                            <CardTitle>Docker Compose for Local Development</CardTitle>
                        </div>
                        <CardDescription>
                            The `docker-compose.yml` file simplifies managing the application container, especially when you might add other services like a database.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <CodeBlock lang="yaml" code={dockerComposeContent} />
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Terminal className="h-8 w-8 text-primary" />
                            <CardTitle>Common Docker Commands</CardTitle>
                        </div>
                        <CardDescription>
                           A quick reference for building and running your containerized application.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Alert>
                            <AlertTitle>Executing Commands</AlertTitle>
                            <AlertDescription>
                               These commands should be run in your terminal from the root directory of the project, where the `Dockerfile` and `docker-compose.yml` files are located.
                            </AlertDescription>
                        </Alert>
                         <CodeBlock lang="bash" code={dockerCommands} />
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Workflow className="h-8 w-8 text-primary" />
                            <CardTitle>CI/CD Pipeline Fundamentals</CardTitle>
                        </div>
                        <CardDescription>
                           Automate your build and deployment process using a CI/CD pipeline.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Alert>
                            <AlertTitle>Continuous Integration & Deployment</AlertTitle>
                            <AlertDescription>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Continuous Integration (CI):</strong> The practice of frequently merging code changes from multiple developers into a central repository. After each merge, an automated build and test sequence is run.</li>
                                    <li><strong>Continuous Deployment (CD):</strong> Automatically deploys every code change that passes the CI stage to a production environment, ensuring that new features and fixes are available to users quickly.</li>
                                </ul>
                            </AlertDescription>
                        </Alert>
                         <h4 className="font-semibold mb-2 mt-4">Example CI/CD Pipeline (GitHub Actions)</h4>
                         <p className="text-sm text-muted-foreground mb-2">This workflow, placed in `.github/workflows/ci.yml`, will automatically build and push your Docker image to a container registry whenever you push code to the `main` branch.</p>
                         <CodeBlock lang="yaml" code={cicdPipelineContent} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
