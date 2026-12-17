
import React from "react";
import { getCountrySpecificCookies } from "@/utils/policy/countryUtils";

interface CookiePolicyProps {
  selectedCountry: string;
}

const CookiePolicy: React.FC<CookiePolicyProps> = ({ selectedCountry }) => {
  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <h2 className="text-2xl font-semibold mb-4">Cookie Policy</h2>
      <p className="text-muted-foreground mb-4">
        {getCountrySpecificCookies(selectedCountry)}
      </p>
      
      <h3 className="text-xl font-medium mb-3 mt-6">1. What Are Cookies</h3>
      <p className="text-muted-foreground mb-4">
        Cookies are small text files that are placed on your computer or mobile device when you browse websites. They are widely used to make websites work more efficiently and provide information to the owners of the site.
      </p>
      
      <h3 className="text-xl font-medium mb-3">2. How We Use Cookies</h3>
      <p className="text-muted-foreground mb-4">
        We use cookies for several purposes, including:
      </p>
      <ul className="list-disc pl-6 mb-4 text-muted-foreground">
        <li>Remembering your preferences and settings</li>
        <li>Authentication and security</li>
        <li>Analyzing site traffic and usage</li>
        <li>Measuring our advertising, on a few information pages only and only if you accept (see section 4)</li>
      </ul>
      
      <h3 className="text-xl font-medium mb-3">3. Controlling Cookies</h3>
      <p className="text-muted-foreground mb-4">
        You can control and/or delete cookies as you wish – for details, see aboutcookies.org. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed. If you do this, however, you may have to manually adjust some preferences every time you visit a site and some services and functionalities may not work.
      </p>
      
      <h3 className="text-xl font-medium mb-3">4. Advertising Measurement (Meta)</h3>
      <p className="text-muted-foreground mb-4">
        A small number of our information pages (About, How it works, Our story and this policy page) use the Meta Pixel, provided by Meta Platforms. It sets cookies and tells Meta that one of those pages was visited, together with the page address, your IP address and browser details, so that we can measure our advertising on Facebook and Instagram. Meta may also use this information as described in its own data policy.
      </p>
      <ul className="list-disc pl-6 mb-4 text-muted-foreground">
        <li>The pixel never runs on the home page, the application page, the support page, or on sign-in, account, questionnaire, exercise or other program pages.</li>
        <li>We do not tell Meta whether you applied, and we do not send Meta your name, email address, application answers or any information you enter in the program.</li>
        <li>Wherever you are, it runs only after you accept advertising cookies. Until then, and after a refusal, it is not loaded.</li>
        <li>Before it loads we remove campaign labels and anything else after the page name from the address, so Meta receives the page address only.</li>
        <li>You can change your choice at any time with the "Cookie settings" button at the bottom of every page. A browser "Global Privacy Control" signal is treated as a refusal.</li>
      </ul>
      <p className="text-muted-foreground mb-4">
        When you apply, we also keep the campaign labels (UTM parameters) from the link you arrived through with your application, so we know which channels reach people. These stay in our own records.
      </p>

      <p className="text-muted-foreground">
        Last updated: December 11, 2026
      </p>
    </div>
  );
};

export default CookiePolicy;
