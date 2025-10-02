import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Server, FunctionSquare, Database, Cloud } from "lucide-react";

const lambdaCode = `// index.mjs - An AWS Lambda function
export const handler = async (event) => {
  console.log("Event: ", event);
  
  const response = {
    statusCode: 200,
    body: JSON.stringify({
      message: 'Hello from Lambda!',
      input: event,
    }),
  };
  
  return response;
};
`;

const cloudFunctionCode = `// index.js - A Google Cloud Function
const functions = require('@google-cloud/functions-framework');

functions.http('helloHttp', (req, res) => {
  console.log("Request: ", req.body);
  
  res.status(200).send({
    message: 'Hello from Cloud Functions!',
    input: req.body,
  });
});
`;

const s3UploadCode = `import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import fs from "fs";

const s3Client = new S3Client({ region: "us-east-1" });

export const uploadFile = async (bucketName, filePath, key) => {
  const fileStream = fs.createReadStream(filePath);

  const uploadParams = {
    Bucket: bucketName,
    Key: key, // The name of the file in the bucket
    Body: fileStream,
  };

  try {
    const data = await s3Client.send(new PutObjectCommand(uploadParams));
    console.log("Success", data);
    return data;
  } catch (err) {
    console.log("Error", err);
  }
};
`;

const gcsUploadCode = `import { Storage } from "@google-cloud/storage";

const storage = new Storage();

async function uploadFile(bucketName, filePath, destFileName) {
  await storage.bucket(bucketName).upload(filePath, {
    destination: destFileName,
  });

  console.log(\`\${filePath} uploaded to \${bucketName}.\`);
}
`;


export default function CloudPage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Cloud Service Composer</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Explore fundamental cloud computing services from AWS and Google Cloud, and see how to deploy and manage applications in the cloud.
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Cloud Providers: AWS vs. GCP</CardTitle>
                        <CardDescription>A brief look at the two leading cloud platforms.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold mb-2">Amazon Web Services (AWS)</h3>
                            <p className="text-muted-foreground">The oldest and most dominant player in the cloud market. AWS offers an extensive and mature suite of services, making it a go-to for a vast range of applications, from startups to large enterprises. It is known for its reliability and massive global infrastructure.</p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">Google Cloud Platform (GCP)</h3>
                            <p className="text-muted-foreground">A strong competitor known for its expertise in networking, data analytics, and machine learning, leveraging Google's own internal infrastructure. GCP is often praised for its competitive pricing and strong performance in specific domains.</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                         <div className="flex items-center gap-4">
                            <Server className="h-8 w-8 text-primary" />
                            <CardTitle>Compute Services</CardTitle>
                        </div>
                        <CardDescription>The foundation of cloud computing: virtual servers and serverless functions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="serverless" className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="serverless">Serverless Functions</TabsTrigger>
                                <TabsTrigger value="vms">Virtual Machines</TabsTrigger>
                            </TabsList>
                            <TabsContent value="serverless" className="pt-4">
                                <div className="grid md:grid-cols-2 gap-6">
                                     <div>
                                        <h4 className="font-semibold">AWS Lambda</h4>
                                        <p className="text-sm text-muted-foreground mb-2">Run code without provisioning or managing servers. You pay only for the compute time you consume.</p>
                                        <CodeBlock lang="javascript" code={lambdaCode} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Google Cloud Functions</h4>
                                        <p className="text-sm text-muted-foreground mb-2">A scalable, pay-as-you-go Functions-as-a-Service (FaaS) to run your code with zero server management.</p>
                                        <CodeBlock lang="javascript" code={cloudFunctionCode} />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="vms" className="pt-4">
                                 <div className="grid md:grid-cols-2 gap-6">
                                     <div>
                                        <h4 className="font-semibold">AWS EC2 (Elastic Compute Cloud)</h4>
                                        <p className="text-sm text-muted-foreground">Provides secure, resizable compute capacity in the cloud. It's designed to make web-scale cloud computing easier for developers. You have full control over your virtual machine instances.</p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Google Compute Engine</h4>
                                        <p className="text-sm text-muted-foreground">High-performance, scalable virtual machines running in Google's innovative data centers and worldwide fiber network. Offers fast boot times and consistent performance.</p>
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
                
                 <Card>
                    <CardHeader>
                         <div className="flex items-center gap-4">
                            <Database className="h-8 w-8 text-primary" />
                            <CardTitle>Storage Services</CardTitle>
                        </div>
                        <CardDescription>Storing and retrieving data, from static assets to large datasets.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="object" className="w-full">
                            <TabsList>
                                <TabsTrigger value="object">Object Storage</TabsTrigger>
                            </TabsList>
                            <TabsContent value="object" className="pt-4">
                                <div className="grid md:grid-cols-2 gap-6">
                                     <div>
                                        <h4 className="font-semibold">AWS S3 (Simple Storage Service)</h4>
                                        <p className="text-sm text-muted-foreground mb-2">An object storage service offering industry-leading scalability, data availability, security, and performance. Used for websites, mobile apps, backup, and data lakes.</p>
                                        <CodeBlock lang="javascript" code={s3UploadCode} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Google Cloud Storage</h4>
                                        <p className="text-sm text-muted-foreground mb-2">A unified object storage for developers and enterprises, from live data serving to data analytics/ML and data archiving.</p>
                                        <CodeBlock lang="javascript" code={gcsUploadCode} />
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>

            </div>
        </div>
    );
}
