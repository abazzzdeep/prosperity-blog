import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-2 border-border/50 shadow-xl">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 text-destructive items-center justify-center">
            <AlertCircle className="h-12 w-12" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-center mb-2">Page Not Found</h1>
          <p className="text-muted-foreground text-center mb-6">
            We couldn't find the page you were looking for. It might have been moved or deleted.
          </p>
          
          <div className="flex justify-center">
            <Link href="/">
              <Button size="lg" className="w-full">Return Home</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
