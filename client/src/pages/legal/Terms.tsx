import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className="flex-grow py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl font-serif font-bold mb-8">Terms and Conditions</h1>
          <div className="prose prose-lg prose-headings:font-serif">
            <h3>Welcome to Prosperity Circle!</h3>
            <p>
              These terms and conditions outline the rules and regulations for the use of Prosperity Circle's Website.
            </p>
            <h3>Cookies</h3>
            <p>
              We employ the use of cookies. By accessing Prosperity Circle, you agreed to use cookies in agreement with the Prosperity Circle's Privacy Policy.
            </p>
            <h3>License</h3>
            <p>
              Unless otherwise stated, Prosperity Circle and/or its licensors own the intellectual property rights for all material on Prosperity Circle. 
              All intellectual property rights are reserved.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
