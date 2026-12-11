import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { BetaSessionProvider } from "@/contexts/BetaSessionContext";
import { UserStatusProvider } from "@/contexts/UserStatusContext";
import { BetaAccessGate } from "@/components/BetaAccessGate";
import { SharedHeader } from "@/components/SharedHeader";
import { BetaFeedbackForm } from "@/components/BetaFeedbackForm";
import ConnectionStatusIndicator from "@/components/ConnectionStatusIndicator";
import Index from "@/pages/Index";
import Apply from "@/pages/Apply";
import SignIn from "@/pages/SignIn";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import Profile from "@/pages/Profile";
import NotFound from "@/pages/NotFound";
import PhaseOne from "@/pages/PhaseOne";
import PhaseOneVideoPlayer from "@/components/phase-one/PhaseOneVideoPlayer";
import PhaseTwo from "@/pages/PhaseTwo";
import PhaseThree from "@/pages/PhaseThree";
import PhaseFour from "@/pages/PhaseFour";
import LearnMore from "@/pages/LearnMore";
import About from "@/pages/About";
import Story from "@/pages/Story";
import Support from "@/pages/Support";
import Policy from "@/pages/Policy";
import { Navigate } from "react-router-dom";
import Questionnaire from "@/pages/Questionnaire";
import { CookieConsent } from "@/components/compliance/CookieConsent";
import { AgeVerification } from "@/components/compliance/AgeVerification";
import { MedicalDisclaimer } from "@/components/compliance/MedicalDisclaimer";
import DiagnosisGuard from "@/components/compliance/DiagnosisGuard";
import { DiagnosisAttestation } from "@/components/compliance/DiagnosisAttestation";
import NotDiagnosed from "@/pages/NotDiagnosed";
import WelcomeOnboarding from "@/components/onboarding/WelcomeOnboarding";
import Admin from "@/pages/Admin";
import { BetaAdminGuard } from "@/components/compliance/BetaAdminGuard";
import { useDataMigration } from "@/hooks/useDataMigration";
import PhaseGuard from "@/components/compliance/PhaseGuard";
import { shouldValidateBetaAccess } from "@/lib/betaAccessRouting";
import { HelmetProvider } from "react-helmet-async";
import RouteSeo from "@/components/seo/RouteSeo";
import MetaPixel from "@/components/tracking/MetaPixel";

// Pages that have their own header
const PAGES_WITH_OWN_HEADER = ['/', '/apply'];
const PUBLIC_PATHS = ['/', '/apply', '/about', '/support', '/story', '/learn-more', '/sign-in', '/register', '/policy', '/not-diagnosed'];

function AppContent() {
  const location = useLocation();
  const showSharedHeader = !PAGES_WITH_OWN_HEADER.includes(location.pathname);
  
  // Run data migration for authenticated users
  useDataMigration();
  const isPublic = PUBLIC_PATHS.includes(location.pathname);

  const content = (
    <div className="min-h-screen bg-background">
      {showSharedHeader && <SharedHeader title="Recovery Program" />}
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Index />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/about" element={<About />} />
        <Route path="/support" element={<Support />} />
        <Route path="/story" element={<Story />} />
        <Route path="/learn-more" element={<LearnMore />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
        <Route path="/pricing" element={<Navigate to="/dashboard" replace />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/not-diagnosed" element={<NotDiagnosed />} />
        
        {/* Beta protected routes - BetaAccessGate handles all access control */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/onboarding" element={<WelcomeOnboarding />} />
        
        <Route 
          path="/questionnaire/:id" 
          element={
            <DiagnosisGuard>
              <Questionnaire />
            </DiagnosisGuard>
          } 
        />
        
        {/* Phase routes with diagnosis guard and phase gating */}
        <Route 
          path="/phase-one" 
          element={
            <DiagnosisGuard>
              <PhaseGuard requiredPhase={1}>
                <PhaseOne />
              </PhaseGuard>
            </DiagnosisGuard>
          } 
        />
        <Route 
          path="/phase-one/video" 
          element={
            <DiagnosisGuard>
              <PhaseGuard requiredPhase={1}>
                <PhaseOneVideoPlayer />
              </PhaseGuard>
            </DiagnosisGuard>
          } 
        />
        <Route 
          path="/phase-two" 
          element={
            <DiagnosisGuard>
              <PhaseGuard requiredPhase={2}>
                <PhaseTwo />
              </PhaseGuard>
            </DiagnosisGuard>
          } 
        />
        <Route 
          path="/phase-three" 
          element={
            <DiagnosisGuard>
              <PhaseGuard requiredPhase={3}>
                <PhaseThree />
              </PhaseGuard>
            </DiagnosisGuard>
          } 
        />
        <Route 
          path="/phase-four" 
          element={
            <DiagnosisGuard>
              <PhaseGuard requiredPhase={4}>
                <PhaseFour />
              </PhaseGuard>
            </DiagnosisGuard>
          } 
        />
        
        {/* Admin route - uses beta admin guard */}
        <Route 
          path="/admin" 
          element={
            <BetaAdminGuard>
              <Admin />
            </BetaAdminGuard>
          } 
        />
        
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Connection status indicator */}
      <ConnectionStatusIndicator />

      {/* Global compliance components */}
      <CookieConsent />
      {!isPublic && (
        <>
          <AgeVerification />
          <MedicalDisclaimer />
          <DiagnosisAttestation />
          <BetaFeedbackForm />
        </>
      )}
      <Toaster />
    </div>
  );

  if (!shouldValidateBetaAccess(isPublic, location.search)) return content;
  return <BetaAccessGate signupUrl="/apply">{content}</BetaAccessGate>;
}

function App() {
  return (
    <HelmetProvider>
      <BetaSessionProvider>
        <Router>
          <RouteSeo />
          <MetaPixel />
          <UserStatusProvider>
            <AppContent />
          </UserStatusProvider>
        </Router>
      </BetaSessionProvider>
    </HelmetProvider>
  );
}

export default App;
