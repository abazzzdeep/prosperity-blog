import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className="flex-grow py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl font-serif font-bold mb-8">Privacy Policy</h1>
          <div className="prose prose-lg prose-headings:font-serif">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            <p>
              At Prosperity Circle, accessible from our website, one of our main priorities is the privacy of our visitors. 
              This Privacy Policy document contains types of information that is collected and recorded by Prosperity Circle and how we use it.
            </p>
            <h3>Consent</h3>
            <p>By using our website, you hereby consent to our Privacy Policy and agree to its terms.</p>
            <h3>Information we collect</h3>
            <p>
              The personal information that you are asked to provide, and the reasons why you are asked to provide it, 
              will be made clear to you at the point we ask you to provide your personal information.
            </p>
            {/* ... standard privacy boilerplate ... */}
            <p>
              If you have additional questions or require more information about our Privacy Policy, 
              do not hesitate to contact us at abhashdeeep@gmail.com.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
