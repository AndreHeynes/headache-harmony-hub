import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Footer from "@/components/layout/Footer";
import MainHeader from "@/components/layout/MainHeader";
import { CohortApplication } from "@/components/landing/CohortApplication";
import { ArrowRight, BookOpen, CalendarDays, ClipboardList, LineChart, ShieldCheck, Dumbbell, Mail } from "lucide-react";
import { COHORT_OPENING_BADGE, COHORT_OPENING_NOTE, JOURNAL_REWARD, PREVIEW_EMAIL_LINK } from "@/components/landing/betaOffer";
import { PublicSafety } from "@/components/landing/PublicSafety";
import { BetaCapacityNote } from "@/components/landing/BetaCapacityNote";
import { useBetaCapacity } from "@/hooks/useBetaCapacity";

const PHASES = [
  { icon: ClipboardList, title: "Get a clear picture of your headaches", when: "Week 1 · Phase 1", text: "Answer questions about your headaches and the everyday activities you want to get back to. This gives you a starting point to measure your progress." },
  { icon: CalendarDays, title: "Build confidence, one day at a time", when: "Weeks 2–11 · Phase 2", text: "Follow a daily calendar of gentle, gradually paced movement, posture work and self-management learning. Build a routine without pushing too hard on good days." },
  { icon: LineChart, title: "See your before-and-after results", when: "Week 12 · Phase 3", text: "Repeat your starting assessments and compare the same everyday activities side by side. See what has changed, and what still needs support." },
  { icon: Dumbbell, title: "Keep the routine that works for you", when: "Ongoing · Phase 4", text: "Choose exercises for your own maintenance routine, record your sessions in a diary and plan your return to activity." },
];

const Index = () => {
  const capacity = useBetaCapacity();

  return (
  <div className="min-h-screen bg-background">
    <MainHeader />
    <main className="pt-16">
      <section className="container mx-auto px-4 py-6 md:py-12 text-center max-w-3xl">
        <p className="text-sm font-semibold text-primary mb-3">Free beta participation · {capacity.isFull ? `All ${capacity.limit} places are taken` : COHORT_OPENING_BADGE}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Recover from Headache, Reclaim Your Life!</h1>
        <p className="text-lg text-muted-foreground mb-4">A free, clinician-designed program to rebuild everyday confidence through movement and self-management — alongside your medical care.</p>
        <p className="text-sm text-muted-foreground mb-6">For people with diagnosed migraine, tension-type, cluster, neck-related or jaw-related headache.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button size="lg" asChild><a href="#apply">Check if I’m eligible — free <ArrowRight className="h-4 w-4 ml-1" /></a></Button>
          <Button size="lg" variant="outline" asChild><a href="#syllabus">Explore the 4 phases</a></Button>
        </div>
        <p className="text-sm text-muted-foreground mt-4 flex items-center justify-center gap-2"><ShieldCheck className="h-4 w-4 shrink-0 text-primary" />Designed by a physiotherapist with over 20 years of experience.</p>
        <p className="text-sm text-muted-foreground mt-4">Already have access? <Link to="/dashboard" className="text-primary underline">Go to the program</Link></p>
      </section>

      <section className="bg-muted py-14">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-3">Talk to your doctor. Take back your days.</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">Two separate tools, with one purpose: help you understand your headaches and take practical steps between appointments.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card rounded-lg border border-border p-6">
              <BookOpen className="h-8 w-8 text-primary mb-3" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Understand and share your experience</h3>
              <p className="text-foreground mb-4">The My Headache Experience Journal App helps you track symptoms and prepare clear reports to discuss with your doctor.</p>
              <Button variant="outline" asChild><a href="https://headacherecovery.org">Explore the Journal <ArrowRight className="h-4 w-4 ml-2" /></a></Button>
            </div>
            <div className="bg-card rounded-lg border border-primary p-6">
              <LineChart className="h-8 w-8 text-primary mb-3" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Take practical steps between appointments</h3>
              <p className="text-foreground mb-4">This 12-week program combines movement, education and a daily routine to support your everyday function, with progress you can compare.</p>
              <Button variant="outline" asChild><a href="#syllabus">See your journey <ArrowRight className="h-4 w-4 ml-2" /></a></Button>
            </div>
          </div>
        </div>
      </section>

      <section id="syllabus" className="py-14 scroll-mt-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">Your 12-week journey</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {PHASES.map(({ icon: Icon, title, when, text }) => (
              <div key={title} className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center justify-between mb-3">
                  <Icon className="h-7 w-7 text-primary" />
                  <span className="text-xs font-medium px-2 py-1 rounded bg-muted text-muted-foreground">{when}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted py-14">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">What you give. What you get.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            {[
              ["About 20 min a day", "Short morning and evening sessions"],
              ["12 structured weeks", "With review days built in every week"],
              ["Free during beta", "Full access to the complete program"],
              ["Your completion reward", JOURNAL_REWARD],
            ].map(([t, d]) => (
              <div key={t} className="bg-card rounded-lg border border-border p-5">
                <p className="font-semibold text-foreground">{t}</p>
                <p className="text-sm text-muted-foreground mt-1">{d}</p>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div><h3 className="text-lg font-semibold text-foreground mb-3">What we ask of you</h3><ul className="list-disc pl-5 space-y-2 text-muted-foreground"><li>Follow your daily routine for 12 weeks.</li><li>Complete a short weekly check-in.</li><li>Share feedback at the end of each phase.</li></ul></div>
            <div><h3 className="text-lg font-semibold text-foreground mb-3">What you keep</h3><ul className="list-disc pl-5 space-y-2 text-muted-foreground"><li>Your personal maintenance program.</li><li>Your before-and-after progress summary.</li><li>The skills to continue your self-management routine.</li></ul></div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="text-2xl font-bold text-foreground mb-4">Who’s behind this?</h2>
          <p className="font-semibold text-foreground mb-3">Physiotherapist · MPhsyio</p>
          <p className="text-muted-foreground mb-4">Created by a physiotherapist with over two decades of experience helping people manage headache and complex pain. The program brings clinical experience, movement and pain education into a structured daily routine.</p>
          <p className="text-muted-foreground mb-4">The beta is an opportunity to help improve the program. Your results are individual; participation is not a promise of headache relief.</p>
          <Button variant="outline" asChild><Link to="/story">Read the story behind the program <ArrowRight className="h-4 w-4 ml-2" /></Link></Button>
        </div>
      </section>

      <section id="apply" className="py-14 scroll-mt-16">
        <div className="container mx-auto px-4 max-w-xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-2">Apply for the free beta</h2>
          <p className="text-center text-muted-foreground mb-2">Free participation. Three quick steps — about one minute. Applications are reviewed before access is offered.</p>
          <p className="text-center text-sm text-muted-foreground mb-3">{COHORT_OPENING_NOTE}</p>
          <BetaCapacityNote />
          <div className="bg-card rounded-lg border border-border p-5 sm:p-6">
            <CohortApplication />
          </div>
          <div className="text-center mt-5"><Button variant="ghost" asChild><a href={PREVIEW_EMAIL_LINK}><Mail className="h-4 w-4 mr-2" />Email me the link for later</a></Button></div>
        </div>
      </section>

      <PublicSafety />
    </main>
    <Footer />
  </div>
  );
};

export default Index;
