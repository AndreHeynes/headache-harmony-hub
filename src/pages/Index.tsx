import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Footer from "@/components/layout/Footer";
import MainHeader from "@/components/layout/MainHeader";
import { CohortApplication } from "@/components/landing/CohortApplication";
import { AlertTriangle, ArrowRight, BookOpen, CalendarDays, ClipboardList, LineChart, ShieldCheck, Dumbbell } from "lucide-react";

const PHASES = [
  { icon: ClipboardList, title: "Phase 1 · Baseline", when: "Week 1", text: "Nine validated clinical questionnaires (HIT-6, MIDAS, PSFS and more) establish your starting point and headache profile." },
  { icon: CalendarDays, title: "Phase 2 · Active Management", when: "Weeks 2–11", text: "A daily calendar of graded neck mobility, stability, sensorimotor and posture work — paced to avoid the boom-and-bust cycle." },
  { icon: LineChart, title: "Phase 3 · Progress Evaluation", when: "Week 12", text: "Repeat your Week 1 questionnaires and see your before-and-after results side by side." },
  { icon: Dumbbell, title: "Phase 4 · Long-Term Maintenance", when: "Ongoing", text: "Build your own maintenance routine from the exercise library, with posture education and a return-to-sport plan." },
];

const Index = () => (
  <div className="min-h-screen bg-background">
    <MainHeader />
    <main className="pt-16">
      <section className="container mx-auto px-4 py-16 text-center max-w-3xl">
        <img src="/lovable-uploads/37b87337-8892-418a-932d-e700a3a4568d.png" alt="Recover From Headache logo" className="w-40 h-40 mx-auto mb-6" />
        <p className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-accent text-accent-foreground mb-4">For diagnosed Migraine, Tension-Type, Cluster, Cervicogenic & TMJ-related headache</p>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Recover from Headache, Reclaim Your Life!</h1>
        <p className="text-lg text-muted-foreground mb-8">A clinician-designed, non-drug self-management and physical rehabilitation program to rebuild your daily capacity over 12 weeks.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button size="lg" asChild><a href="#apply">Apply for the 12-Week Beta <ArrowRight className="h-4 w-4 ml-1" /></a></Button>
          <Button size="lg" variant="outline" asChild><a href="#syllabus">Explore the 4 phases</a></Button>
        </div>
        <p className="text-sm text-muted-foreground mt-4">Already have access? <Link to="/dashboard" className="text-primary underline">Go to the program</Link></p>
      </section>

      <section className="bg-muted py-14">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">The two-tool clinical bridge</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card rounded-xl border border-border p-6">
              <BookOpen className="h-8 w-8 text-primary mb-3" />
              <h3 className="text-xl font-semibold text-foreground">Tool 1 · The Journal</h3>
              <p className="text-sm text-muted-foreground mb-2">The communication tool · <a href="https://headacherecovery.org" className="text-primary underline">headacherecovery.org</a></p>
              <p className="text-foreground">Track your symptoms and turn them into doctor-ready reports for your 15-minute consultations.</p>
            </div>
            <div className="bg-card rounded-xl border border-primary p-6">
              <LineChart className="h-8 w-8 text-primary mb-3" />
              <h3 className="text-xl font-semibold text-foreground">Tool 2 · The 12-Week Program</h3>
              <p className="text-sm text-muted-foreground mb-2">The outcome tool · this platform</p>
              <p className="text-foreground">A structured, non-drug rehabilitation journey that measures real change in how you live with headache.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="syllabus" className="py-14 scroll-mt-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">Your 12-week journey</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {PHASES.map(({ icon: Icon, title, when, text }) => (
              <div key={title} className="bg-card rounded-xl border border-border p-6">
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
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">Cohort expectations & beta incentive</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            {[
              ["About 20 min a day", "Short morning and evening sessions"],
              ["12 structured weeks", "With review days built in every week"],
              ["Free during beta", "Full access to the complete program"],
              ["Bonus", "Premium Journal App access free for 1 month after you finish the beta"],
            ].map(([t, d]) => (
              <div key={t} className="bg-card rounded-xl border border-border p-5">
                <p className="font-semibold text-foreground">{t}</p>
                <p className="text-sm text-muted-foreground mt-1">{d}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">We ask for a short weekly check-in and your feedback at the end of each phase. After graduating you keep your maintenance program and progress summary.</p>
        </div>
      </section>

      <section id="apply" className="py-14 scroll-mt-16">
        <div className="container mx-auto px-4 max-w-xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-2">Apply for the beta cohort</h2>
          <p className="text-center text-muted-foreground mb-8">Three quick steps — about one minute.</p>
          <div className="bg-card rounded-xl border border-border p-6">
            <CohortApplication />
          </div>
        </div>
      </section>

      <section className="pb-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-4">
          <div className="flex gap-3 p-5 rounded-xl border border-destructive/40 bg-destructive/5">
            <AlertTriangle className="h-6 w-6 text-destructive shrink-0" />
            <p className="text-sm text-foreground"><strong>Seek emergency care immediately</strong> if you experience a sudden severe ("thunderclap") headache, fever with neck stiffness, new weakness, numbness, speech or vision changes, or headache after a head injury.</p>
          </div>
          <div className="flex gap-3 p-5 rounded-xl border border-border bg-card">
            <ShieldCheck className="h-6 w-6 text-primary shrink-0" />
            <p className="text-sm text-muted-foreground">This program is complementary to your medical care — not a replacement for your doctor's treatment or acute medication. It does not diagnose or prescribe; it provides structured self-management for people who already have a confirmed medical diagnosis.</p>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Index;
