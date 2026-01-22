import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      <main className="flex-grow">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            
            {/* Header */}
            <div className="text-center mb-16">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-serif font-bold mb-6"
              >
                About Prosperity Circle
              </motion.h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Demystifying personal finance for the next generation of investors and savers.
              </p>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="md:col-span-2 space-y-8">
                <section className="prose prose-lg prose-headings:font-serif prose-headings:font-bold prose-p:text-muted-foreground prose-a:text-primary">
                  <p>
                    Welcome to <strong>Prosperity Circle</strong>. We believe that financial freedom shouldn't be complicated. 
                    Our mission is to break down complex financial concepts into simple, actionable steps that anyone can follow.
                  </p>
                  
                  <h3>Why We Started</h3>
                  <p>
                    Navigating the world of money as a student or young professional can be overwhelming. 
                    Between student loans, savings accounts, credit scores, and investment options, it's easy to get lost.
                    We created this space to be the guide we wish we had when we started.
                  </p>

                  <h3>Our Philosophy</h3>
                  <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                    <li><strong>Simplicity:</strong> No jargon without explanation.</li>
                    <li><strong>Transparency:</strong> Honest reviews and clear advice.</li>
                    <li><strong>Long-term Growth:</strong> We don't believe in "get rich quick" schemes.</li>
                  </ul>

                  <h3>Who Is This For?</h3>
                  <p>
                    If you're looking to build your first budget, start an emergency fund, or make your first investment, 
                    you're in the right place. We create content specifically for beginners who are ready to take control.
                  </p>
                </section>

                <div className="p-8 bg-secondary/30 rounded-2xl border border-secondary">
                  <h3 className="text-xl font-serif font-bold mb-4">Contact Information</h3>
                  <div className="space-y-2 text-muted-foreground">
                    <p><strong>Name:</strong> Abhash Deep</p>
                    <p><strong>Email:</strong> abhashdeeep@gmail.com</p>
                    <p><strong>Phone:</strong> 9065682814</p>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <aside className="space-y-8">
                <div className="sticky top-24">
                  <div className="bg-primary/5 p-6 rounded-2xl mb-8 border border-primary/10">
                    <h3 className="font-serif font-bold text-lg mb-2">Important Note</h3>
                    <p className="text-sm text-muted-foreground">
                      We are an educational platform. The content on this site is for informational purposes only and does not constitute financial advice.
                    </p>
                  </div>
                  
                  <AdPlaceholder slot="sidebar" />
                </div>
              </aside>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
