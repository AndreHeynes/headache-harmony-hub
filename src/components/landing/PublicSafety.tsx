import { ShieldCheck } from "lucide-react";

export const PublicSafety = () => (
  <section aria-label="Medical safety" className="border-t border-border py-8">
    <div className="container mx-auto max-w-3xl px-4 space-y-4">
      <div className="flex gap-3">
        <ShieldCheck className="h-6 w-6 shrink-0 text-primary" />
        <p className="text-sm text-muted-foreground">This program supports self-management alongside your medical care. It does not diagnose, prescribe, replace treatment or provide emergency care. Continue your prescribed treatment and discuss any changes with your doctor.</p>
      </div>
      <p className="text-sm text-foreground"><strong>When to seek urgent help:</strong> Seek emergency care immediately for a sudden severe ("thunderclap") headache, fever with neck stiffness, new weakness, numbness, speech or vision changes, or headache after a head injury.</p>
    </div>
  </section>
);