
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

export const CookieConsent = () => {
  const [open, setOpen] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const { toast } = useToast();
  
  // Cookie consent preferences
  const [preferences, setPreferences] = useState({
    necessary: true, // Always true and disabled
    analytics: false,
    marketing: false,
    personalizedContent: false
  });

  useEffect(() => {
    // Check if user has already consented
    const hasConsented = localStorage.getItem("cookie-consent");
    if (!hasConsented) {
      setOpen(true);
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
      personalizedContent: true
    };
    
    setPreferences(allAccepted);
    saveConsent(allAccepted);
    setOpen(false);
  };

  const handleAcceptSelected = () => {
    saveConsent(preferences);
    setOpen(false);
  };

  const saveConsent = (consentPreferences: typeof preferences) => {
    localStorage.setItem("cookie-consent", JSON.stringify(consentPreferences));
    localStorage.setItem("cookie-consent-date", new Date().toISOString());
    
    toast({
      title: "Preferences Saved",
      description: "Your cookie preferences have been saved."
    });
  };

  const rejectOptional = () => {
    const necessaryOnly = { necessary: true, analytics: false, marketing: false, personalizedContent: false };
    setPreferences(necessaryOnly);
    saveConsent(necessaryOnly);
    setOpen(false);
    setShowAdvanced(false);
  };

  return (
    <>
      {open && !showAdvanced && (
        <section aria-label="Cookie preferences" className="fixed bottom-0 inset-x-0 z-50 border-t border-border bg-background shadow-lg">
          <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center gap-3">
            <p className="text-sm text-muted-foreground flex-1">Necessary cookies keep this site working. Optional cookies are your choice. <Link to="/policy" className="text-primary underline">Privacy policy</Link></p>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Button size="sm" variant="outline" onClick={rejectOptional}>Necessary only</Button>
              <Button size="sm" variant="outline" onClick={() => setShowAdvanced(true)}>Settings</Button>
              <Button size="sm" onClick={handleAcceptAll}>Accept all</Button>
            </div>
          </div>
        </section>
      )}
      <Dialog open={open && showAdvanced} onOpenChange={(value) => { if (!value) setShowAdvanced(false); }}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Cookie Preferences</DialogTitle>
            <DialogDescription>
              We use cookies to enhance your experience, analyze site traffic, and for marketing purposes.
              You can choose which cookies you want to allow.
            </DialogDescription>
          </DialogHeader>

          {showAdvanced ? (
            <div className="space-y-4 py-4">
              <div className="flex items-start space-x-4">
                <Checkbox id="necessary" checked disabled />
                <div>
                  <label htmlFor="necessary" className="font-medium block">Necessary Cookies</label>
                  <p className="text-sm text-muted-foreground">These cookies are required for basic site functionality and cannot be disabled.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Checkbox 
                  id="analytics" 
                  checked={preferences.analytics}
                  onCheckedChange={(checked) => 
                    setPreferences(prev => ({...prev, analytics: checked as boolean}))
                  }
                />
                <div>
                  <label htmlFor="analytics" className="font-medium block">Analytics Cookies</label>
                  <p className="text-sm text-muted-foreground">These cookies help us improve our website by collecting anonymous information.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Checkbox 
                  id="marketing" 
                  checked={preferences.marketing}
                  onCheckedChange={(checked) => 
                    setPreferences(prev => ({...prev, marketing: checked as boolean}))
                  }
                />
                <div>
                  <label htmlFor="marketing" className="font-medium block">Marketing Cookies</label>
                  <p className="text-sm text-muted-foreground">These cookies are used to track advertising effectiveness and to display personalized ads.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Checkbox 
                  id="personalized-content" 
                  checked={preferences.personalizedContent}
                  onCheckedChange={(checked) => 
                    setPreferences(prev => ({...prev, personalizedContent: checked as boolean}))
                  }
                />
                <div>
                  <label htmlFor="personalized-content" className="font-medium block">Personalized Content</label>
                  <p className="text-sm text-muted-foreground">These cookies allow us to provide content that is more relevant to your interests.</p>
                </div>
              </div>
            </div>
          ) : null}

          <DialogFooter className="flex-col sm:flex-col gap-2">
            <div className="flex w-full justify-between">
              <Button 
                variant="ghost" 
                onClick={() => setShowAdvanced(!showAdvanced)}
                type="button"
              >
                {showAdvanced ? "Simple View" : "Advanced Settings"}
              </Button>
              <div className="flex gap-2">
                {showAdvanced && (
                  <Button
                    variant="outline"
                    onClick={handleAcceptSelected}
                  >
                    Save Preferences
                  </Button>
                )}
                <Button onClick={handleAcceptAll}>
                  Accept All
                </Button>
              </div>
            </div>
            <p className="text-xs text-center text-muted-foreground pt-2">
              By using our website, you acknowledge that you have read and understand our{" "}
              <Link to="/policy" className="text-primary hover:underline">Privacy Policy</Link> and{" "}
              <Link to="/policy?tab=terms" className="text-primary hover:underline">Terms of Service</Link>
            </p>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Floating "Manage Cookies" button - only visible when consent has been given */}
      {!open && (
        <Button
          size="sm"
          variant="outline"
          onClick={() => { setOpen(true); setShowAdvanced(true); }}
          className="m-4 text-xs"
        >
          Manage Cookies
        </Button>
      )}
    </>
  );
};
