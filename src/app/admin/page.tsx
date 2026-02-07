
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ExternalLink, Database, Edit } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow pt-24 md:pt-32">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold font-headline mb-4 text-primary">Admin Panel Guide</h1>
                <p className="text-lg text-muted-foreground">How to manage your website's content.</p>
            </div>

            <Card className="shadow-lg border">
                <CardHeader>
                    <CardTitle>What is the Admin Panel?</CardTitle>
                    <CardDescription>
                        Your website's "admin panel" is the Firebase Console. It's a secure web interface provided by Google where you can directly manage your conference data without needing to change any code.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div>
                        <h3 className="font-headline text-xl font-bold mb-4 flex items-center gap-2"><Database className="h-5 w-5 text-primary"/> Step 1: Access the Firebase Console</h3>
                        <p className="text-muted-foreground mb-4">
                            Click the button below to go to the Firebase Console. You'll need to log in with the Google account associated with your project.
                        </p>
                        <Button asChild>
                            <Link href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer">
                                Go to Firebase Console <ExternalLink className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                     <div>
                        <h3 className="font-headline text-xl font-bold mb-4 flex items-center gap-2"><Edit className="h-5 w-5 text-primary"/> Step 2: Edit Your Conference Data</h3>
                         <ol className="list-decimal list-inside space-y-4 text-muted-foreground pl-4">
                            <li>Once logged in, make sure you have selected the correct project: <code className="bg-muted px-2 py-1 rounded-md text-sm font-semibold">website-data-dd505</code>.</li>
                            <li>In the left-hand menu, click on **Build** and then select **Firestore Database**.</li>
                            <li>You will see your data collections. Click on the `config` collection.</li>
                            <li>Inside, there is a single document named `main`. Click on it to open.</li>
                            <li>You can now see all your editable fields: `intro`, `conferenceDate`, `registrationDeadline`, and `registrationFees`.</li>
                            <li>To edit a value, hover over it and click the pencil icon. After making your change, click **Update**.</li>
                        </ol>
                    </div>

                    <div>
                        <p className="text-muted-foreground font-medium text-center bg-muted p-4 rounded-lg">
                            That's it! Any changes you save in the Firebase Console will be reflected on your website automatically.
                        </p>
                    </div>
                </CardContent>
            </Card>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
