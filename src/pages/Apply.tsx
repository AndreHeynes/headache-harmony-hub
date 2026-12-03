import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import { CohortApplication } from "@/components/landing/CohortApplication";

const Apply = () => (
  <div className="min-h-screen bg-background">
    <MainHeader />
    <main className="pt-24 pb-16 container mx-auto px-4 max-w-xl">
      <h1 className="text-3xl font-bold text-foreground text-center mb-2">Apply for the 12-Week Beta</h1>
      <p className="text-center text-muted-foreground mb-8">Three quick steps — about one minute.</p>
      <div className="bg-card rounded-xl border border-border p-6"><CohortApplication /></div>
    </main>
    <Footer />
  </div>
);
export default Apply;
