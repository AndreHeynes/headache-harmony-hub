import { useEffect } from "react";
import MainHeader from "@/components/layout/MainHeader";
import Footer from "@/components/layout/Footer";
import { CohortApplication } from "@/components/landing/CohortApplication";
import { COHORT_OPENING_NOTE, JOURNAL_REWARD, PREVIEW_EMAIL_LINK } from "@/components/landing/betaOffer";
import { PublicSafety } from "@/components/landing/PublicSafety";
import { BetaCapacityNote } from "@/components/landing/BetaCapacityNote";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

const Apply = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
  <div className="min-h-screen bg-background">
    <MainHeader />
    <main className="pt-24 pb-16 container mx-auto px-4 max-w-xl">
      <h1 className="text-3xl font-bold text-foreground text-center mb-2">Apply for the 12-Week Beta</h1>
      <p className="text-center text-muted-foreground mb-6">Three quick steps — about one minute. Applications are reviewed before access is offered.</p>
      <div className="border-y border-border py-5 mb-6 space-y-2 text-center">
        <p className="font-semibold text-foreground">Free beta participation · 12 weeks</p>
        <p className="text-muted-foreground">About 20 minutes a day, with a short weekly check-in and feedback after each phase.</p>
        <p className="text-sm text-foreground">{JOURNAL_REWARD}</p>
        <p className="text-xs text-muted-foreground">{COHORT_OPENING_NOTE}</p>
        <BetaCapacityNote />
      </div>
      <div className="bg-card rounded-lg border border-border p-5 sm:p-6"><CohortApplication /></div>
      <div className="text-center mt-6">
        <Button variant="ghost" asChild><a href={PREVIEW_EMAIL_LINK}><Mail className="h-4 w-4 mr-2" />Email me the link for later</a></Button>
      </div>
    </main>
    <PublicSafety />
    <Footer />
  </div>
  );
};
export default Apply;
