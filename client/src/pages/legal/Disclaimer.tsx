import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className="flex-grow py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8 mb-8">
            <h1 className="text-4xl font-serif font-bold mb-6 text-yellow-900">Disclaimer</h1>
            <p className="text-lg font-medium text-yellow-800">
              Prosperity Circle is NOT a financial advisory service. The content provided on this website is for educational and informational purposes only.
            </p>
          </div>
          
          <div className="prose prose-lg prose-headings:font-serif">
            <h3>Not Financial Advice</h3>
            <p>
              The information contained on this website is not intended to be and does not constitute financial advice, 
              investment advice, trading advice, or any other advice.
            </p>
            <p>
              You should not make any decision, financial, investment, trading or otherwise, based on any of the information presented on this website 
              without undertaking independent due diligence and consultation with a professional broker or financial advisor.
            </p>
            <h3>Accuracy of Information</h3>
            <p>
              While we strive to provide accurate and up-to-date information, Prosperity Circle makes no representations as to the accuracy, 
              completeness, suitability, or validity of any information on this site and will not be liable for any errors, omissions, 
              or delays in this information or any losses, injuries, or damages arising from its display or use.
            </p>
            <h3>No Guarantees</h3>
            <p>
              Past performance is not indicative of future results. We make no guarantees about the results you may achieve by applying the 
              information provided on this website.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
