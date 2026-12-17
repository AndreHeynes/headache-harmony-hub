import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { isUnanswered, needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
export const OPEN_COOKIE_SETTINGS_EVENT = "open-cookie-settings";

const globalPrivacyControl = () =>
  typeof navigator !== "undefined" && (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

export const CookieConsent = () => {
  const [bannerOpen, setBannerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const gpc = globalPrivacyControl();

  const refresh = useCallback(() => {
    // Advertising needs an explicit answer from every visitor, so the bar also shows outside the consent regions.
    void needsAnswer(PURPOSES).then((needed) => setBannerOpen(needed || isUnanswered("advertising")));
  }, []);

  const openSettings = useCallback(() => {
    setAnalytics(readChoice("analytics") === "granted");
    setAdvertising(readChoice("advertising") === "granted");
    setSettingsOpen(true);
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    const stop = onConsentChange(refresh);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
      stop();
    };
  }, [refresh, openSettings]);

  const choose = (analyticsOn: boolean, advertisingOn: boolean) => {
    saveChoices({ analytics: analyticsOn ? "granted" : "denied", advertising: advertisingOn ? "granted" : "denied" });
    setBannerOpen(false);
    setSettingsOpen(false);
  };

  return (
    <>
      {bannerOpen && !settingsOpen && (
        <section aria-label="Cookie preferences" className="fixed bottom-0 inset-x-0 z-50 border-t border-border bg-background shadow-lg">
          <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center gap-3">
            <p className="text-sm text-muted-foreground flex-1">
              We count visits without identifying you. If you accept, we also measure clicks, and use cookies to see which of our adverts bring visitors to our information pages. This helps us improve the site and measure our advertising.{" "}
              <Link to="/policy?tab=cookies" className="text-primary underline">Privacy policy</Link>
            </p>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Button size="sm" variant="outline" onClick={() => choose(false, false)}>Reject all</Button>
              <Button size="sm" variant="outline" onClick={() => choose(true, true)}>Accept all</Button>
              <Button size="sm" variant="ghost" onClick={openSettings}>Cookie settings</Button>
            </div>
          </div>
        </section>
      )}

      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Cookie settings</DialogTitle>
            <DialogDescription>
              Choose what you allow. You can change this at any time.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {gpc && (
              <p className="text-sm text-foreground bg-muted rounded-md p-3" role="status">
                Your browser's privacy signal applies, so optional tracking stays off.
              </p>
            )}
            <div>
              <p className="font-medium">Necessary</p>
              <p className="text-sm text-muted-foreground">Always on. These keep the site and sign-in working. We count visits without identifying you.</p>
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <label htmlFor="cookie-analytics" className="font-medium block">Analytics, provided by Lovable</label>
                <p className="text-sm text-muted-foreground">Measures clicks so we can see which parts of the site are useful.</p>
              </div>
              <Switch id="cookie-analytics" checked={!gpc && analytics} disabled={gpc} onCheckedChange={setAnalytics} />
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <label htmlFor="cookie-advertising" className="font-medium block">Advertising, provided by Meta</label>
                <p className="text-sm text-muted-foreground">Uses cookies on a few information pages to show us which adverts bring visitors. It never runs on the application form or inside the program.</p>
              </div>
              <Switch id="cookie-advertising" checked={!gpc && advertising} disabled={gpc} onCheckedChange={setAdvertising} />
            </div>
          </div>

          <DialogFooter className="flex-col sm:flex-col gap-2">
            <Button onClick={() => choose(analytics, advertising)}>Save settings</Button>
            <p className="text-xs text-center text-muted-foreground pt-2">
              Read our{" "}
              <Link to="/policy?tab=cookies" className="text-primary hover:underline">Cookie Policy</Link> and{" "}
              <Link to="/policy" className="text-primary hover:underline">Privacy Policy</Link>.
            </p>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {bannerOpen && <div aria-hidden="true" className="h-32 md:h-20" />}
      <Button size="sm" variant="outline" onClick={openSettings} className="m-4 text-xs">
        Cookie settings
      </Button>
    </>
  );
};
