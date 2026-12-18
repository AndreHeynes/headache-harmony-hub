import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle, Loader2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useBetaCapacity } from "@/hooks/useBetaCapacity";
import { getUtmFields } from "@/lib/attribution";
import { BETA_PARTICIPANT_LIMIT, PREVIEW_EMAIL_LINK } from "@/components/landing/betaOffer";

const DIAGNOSES = [
  { id: "primary", label: "Yes — Primary headache (Migraine, Tension-Type, Cluster)" },
  { id: "cervicogenic", label: "Yes — Cervicogenic (neck-related) or TMJ-related headache" },
  { id: "none", label: "No, I have not yet been evaluated by a doctor" },
];
const GOALS = ["Enjoy more everyday activities", "Feel more confident managing headache", "Return to exercise or sport", "Manage work more comfortably", "Better sleep", "Understand my triggers"];

export const CohortApplication = () => {
  const [step, setStep] = useState(1);
  const [diagnosis, setDiagnosis] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const { toast } = useToast();
  const capacity = useBetaCapacity();
  const containerRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    containerRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [step, done]);

  const toggleGoal = (g: string) => setGoals((p) => (p.includes(g) ? p.filter((x) => x !== g) : [...p, g]));
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const submit = async () => {
    if (name.trim().length < 2 || !emailOk || !agree || capacity.isFull || !["primary", "cervicogenic"].includes(diagnosis)) return;
    setBusy(true);
    try {
    const { error } = await supabase.from("beta_signups").insert({
      email: email.toLowerCase().trim(),
      name: name.trim(),
      has_diagnosis_confirmation: true,
      current_approach: DIAGNOSES.find((d) => d.id === diagnosis)?.label ?? null,
      goals_expectations: goals.join(", ") || null,
      accepted_beta_terms: true,
      accepted_privacy_policy: true,
      accepted_feedback_commitment: true,
      ...getUtmFields(),
    });
    if (error) {
      toast({
        title: error.code === "23505" ? "Already registered" : "Something went wrong",
        description: error.code === "23505" ? "This email has already applied for the beta." : "Please try again shortly.",
        variant: "destructive",
      });
      return;
    }
    setDone(true);
    } catch {
      toast({ title: "Unable to send your application", description: "Please check your connection and try again. Your answers are still here.", variant: "destructive" });
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div ref={containerRef} className="text-center py-10 scroll-mt-24" role="status">
        <CheckCircle className="h-14 w-14 text-primary mx-auto mb-4" />
        <h3 className="text-2xl font-semibold text-foreground mb-2">Application received</h3>
        <div className="space-y-3 text-muted-foreground">
          <p>Thank you, {name.trim().split(" ")[0]}. Your application has been submitted for review. Submitting does not mean you have been accepted or guarantee a place.</p>
          <p>If approved, we'll email your personal access link. You do not need to do anything else right now.</p>
        </div>
      </div>
    );
  }

  if (capacity.isFull) {
    return (
      <div ref={containerRef} className="text-center py-10 scroll-mt-24" role="status">
        <h3 className="text-2xl font-semibold text-foreground mb-2">The beta is full</h3>
        <p className="text-muted-foreground mb-4">All {BETA_PARTICIPANT_LIMIT} places are taken. Thank you for your interest — you're welcome to apply again if a place becomes available.</p>
        <p className="text-muted-foreground mb-5">In the meantime, the My Headache Experience Journal App can help you record symptoms and prepare for your next appointment.</p>
        <div className="flex flex-col gap-2">
          <Button variant="outline" asChild><a href="https://headacherecovery.org">Explore the Headache Journal</a></Button>
          <Button variant="ghost" asChild><a href={PREVIEW_EMAIL_LINK}><Mail className="h-4 w-4 mr-2" />Email me the link for later</a></Button>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="scroll-mt-24">
      <ol aria-label="Application progress" className="flex gap-2 mb-6">
        {["Your goals", "Your diagnosis", "Apply"].map((l, i) => (
          <li key={l} aria-current={step === i + 1 ? "step" : undefined} className={cn("flex-1 text-center text-xs font-medium py-2 rounded-md border", step === i + 1 ? "bg-primary text-primary-foreground border-primary" : step > i + 1 ? "bg-accent text-accent-foreground border-border" : "bg-muted text-muted-foreground border-border")}>
            {i + 1}. {l}
          </li>
        ))}
      </ol>

      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">What would you most like to get back to?</h3>
          <p className="text-sm text-muted-foreground">Choose any that matter to you, or continue without choosing.</p>
          <div className="space-y-3">
            {GOALS.map((g, index) => (
              <div key={g} className="flex items-center gap-3">
                <Checkbox id={`apply-goal-${index}`} checked={goals.includes(g)} onCheckedChange={() => toggleGoal(g)} />
                <Label htmlFor={`apply-goal-${index}`} className="leading-relaxed cursor-pointer">{g}</Label>
              </div>
            ))}
          </div>
          <Button className="w-full" onClick={() => setStep(2)}>Continue</Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3">
          <h3 id="diagnosis-heading" className="text-lg font-semibold text-foreground">Has a doctor, neurologist or headache specialist diagnosed your headache?</h3>
          <p className="text-sm text-muted-foreground">This helps us check that a self-management program is appropriate alongside your medical care.</p>
          <RadioGroup value={diagnosis} onValueChange={setDiagnosis} aria-labelledby="diagnosis-heading">
          {DIAGNOSES.map((d) => (
            <div key={d.id} className={cn("flex items-start gap-3 p-4 rounded-lg border", diagnosis === d.id ? "border-primary bg-accent" : "border-border bg-card")}>
              <RadioGroupItem id={`apply-diagnosis-${d.id}`} value={d.id} className="mt-1 shrink-0" />
              <Label htmlFor={`apply-diagnosis-${d.id}`} className="leading-relaxed cursor-pointer">{d.label}</Label>
            </div>
          ))}
          </RadioGroup>
          {diagnosis === "none" && (
            <div className="p-4 rounded-lg bg-muted text-sm text-foreground space-y-3" role="status">
              <p>You don't need to have all the answers today. Please see a doctor for a diagnosis before applying. The Journal can help you record symptoms and prepare for that conversation; it does not diagnose headache.</p>
              <div className="flex flex-col gap-2">
                <Button variant="outline" asChild><Link to="/not-diagnosed">Prepare for a doctor's visit</Link></Button>
                <Button variant="outline" asChild><a href="https://headacherecovery.org">Explore the Headache Journal</a></Button>
              </div>
              <p>You're welcome to return and apply after your diagnosis.</p>
            </div>
          )}
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button className="flex-1" disabled={!diagnosis || diagnosis === "none"} onClick={() => setStep(3)}>Continue</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={(event) => { event.preventDefault(); void submit(); }} className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Where can we contact you?</h3>
          <div className="space-y-2">
            <Label htmlFor="apply-name">Your name</Label>
            <Input id="apply-name" autoComplete="name" required minLength={2} maxLength={200} value={name} onChange={(e) => setName(e.target.value)} placeholder="First and last name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="apply-email">Email</Label>
            <Input id="apply-email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div className="flex items-start gap-3 text-sm text-foreground">
            <Checkbox id="apply-agreement" checked={agree} onCheckedChange={(v) => setAgree(v === true)} className="mt-0.5" />
            <div><Label htmlFor="apply-agreement" className="leading-relaxed">I understand this is self-management, not emergency or medical treatment. I agree to take part in the 12-week beta, share feedback, and accept the beta terms and privacy policy.</Label><p className="mt-2"><Link to="/policy?tab=terms" className="text-primary underline">Read the terms</Link> · <Link to="/policy" className="text-primary underline">Read the privacy policy</Link></p></div>
          </div>
          <p className="text-xs text-muted-foreground">Your application is used to review your suitability and contact you about beta participation. See our privacy policy for how your information is handled.</p>
          <p className="text-sm text-muted-foreground">Submitting is not acceptance. Applications are reviewed, and approved applicants receive a personal access link by email.</p>
          <div className="flex gap-2">
            <Button type="button" variant="outline" disabled={busy} onClick={() => setStep(2)}>Back</Button>
            <Button type="submit" className="flex-1" disabled={busy || name.trim().length < 2 || !emailOk || !agree}>
              {busy && <Loader2 className="h-4 w-4 animate-spin mr-2" />}{busy ? "Sending…" : "Apply for the free beta"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
