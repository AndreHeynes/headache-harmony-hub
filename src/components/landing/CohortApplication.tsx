import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const DIAGNOSES = [
  { id: "primary", label: "Yes — Primary headache (Migraine, Tension-Type, Cluster)" },
  { id: "cervicogenic", label: "Yes — Cervicogenic (neck-related) or TMJ-related headache" },
  { id: "none", label: "No, I have not yet been evaluated by a doctor" },
];
const GOALS = ["Reduce headache frequency", "Less medication reliance", "Return to exercise or sport", "Work without brain fog", "Better sleep", "Understand my triggers"];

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

  const toggleGoal = (g: string) => setGoals((p) => (p.includes(g) ? p.filter((x) => x !== g) : [...p, g]));
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const submit = async () => {
    if (name.trim().length < 2 || !emailOk || !agree) return;
    setBusy(true);
    const { error } = await supabase.from("beta_signups").insert({
      email: email.toLowerCase().trim(),
      name: name.trim(),
      has_diagnosis_confirmation: true,
      current_approach: DIAGNOSES.find((d) => d.id === diagnosis)?.label ?? null,
      goals_expectations: goals.join(", ") || null,
      accepted_beta_terms: true,
      accepted_privacy_policy: true,
      accepted_feedback_commitment: true,
    });
    setBusy(false);
    if (error) {
      toast({
        title: error.code === "23505" ? "Already registered" : "Something went wrong",
        description: error.code === "23505" ? "This email has already applied for the beta." : "Please try again shortly.",
        variant: "destructive",
      });
      return;
    }
    setDone(true);
  };

  if (done) {
    return (
      <div className="text-center py-10">
        <CheckCircle className="h-14 w-14 text-primary mx-auto mb-4" />
        <h3 className="text-2xl font-semibold text-foreground mb-2">Application received</h3>
        <p className="text-muted-foreground">Thank you, {name.split(" ")[0]}. We'll email your personal access link when your cohort opens.</p>
      </div>
    );
  }

  return (
    <div>
      <ol className="flex gap-2 mb-6">
        {["Clinical fit", "Your goals", "Join the beta"].map((l, i) => (
          <li key={l} className={cn("flex-1 text-center text-xs font-medium py-2 rounded-md border", step === i + 1 ? "bg-primary text-primary-foreground border-primary" : step > i + 1 ? "bg-accent text-accent-foreground border-border" : "bg-muted text-muted-foreground border-border")}>
            {i + 1}. {l}
          </li>
        ))}
      </ol>

      {step === 1 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground">Have you received a medical diagnosis for your headache from a doctor, neurologist or headache specialist?</h3>
          {DIAGNOSES.map((d) => (
            <button key={d.id} type="button" onClick={() => setDiagnosis(d.id)} className={cn("w-full text-left p-4 rounded-lg border transition-colors", diagnosis === d.id ? "border-primary bg-accent" : "border-border bg-card hover:bg-accent")}>
              {d.label}
            </button>
          ))}
          {diagnosis === "none" && (
            <div className="p-4 rounded-lg bg-muted text-sm text-foreground">
              This program is designed for people with a confirmed diagnosis. We'd love you to join once you've seen a doctor.{" "}
              <Link to="/not-diagnosed" className="text-primary underline">What to ask your doctor →</Link>
            </div>
          )}
          <Button className="w-full" disabled={!diagnosis || diagnosis === "none"} onClick={() => setStep(2)}>Continue</Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">What would you most like to change? <span className="text-sm font-normal text-muted-foreground">(choose any)</span></h3>
          <div className="flex flex-wrap gap-2">
            {GOALS.map((g) => (
              <button key={g} type="button" onClick={() => toggleGoal(g)} className={cn("px-4 py-2 rounded-full border text-sm transition-colors", goals.includes(g) ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:bg-accent")}>
                {g}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button className="flex-1" onClick={() => setStep(3)}>Continue</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="apply-name">Your name</Label>
            <Input id="apply-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="First and last name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="apply-email">Email</Label>
            <Input id="apply-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <label className="flex items-start gap-3 text-sm text-foreground">
            <Checkbox checked={agree} onCheckedChange={(v) => setAgree(v === true)} className="mt-0.5" />
            <span>I understand this is an evidence-based self-management program, not emergency or medical treatment, and I agree to take part in the 12-week beta and share feedback. I have read the <Link to="/policy" className="text-primary underline">privacy policy</Link>.</span>
          </label>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
            <Button className="flex-1" disabled={busy || name.trim().length < 2 || !emailOk || !agree} onClick={submit}>
              {busy && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Apply for the beta
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
