import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { SignInProvider } from "@/components/SignInDialog";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { PublicRoute } from "@/components/PublicRoute";
import { AppLayout } from "@/components/AppLayout";
import { captureReferralFromUrl } from "@/lib/referral";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import ResumeBuilder from "@/pages/ResumeBuilder";
import SeoArticleGenerator from "@/pages/SeoArticleGenerator";
import BusinessPlan from "@/pages/BusinessPlan";
import SideHustle from "@/pages/SideHustle";
import LinkedInRoaster from "@/pages/LinkedInRoaster";
import ResumeRoast from "@/pages/ResumeRoast";
import CoverLetter from "@/pages/CoverLetter";
import InterviewPrep from "@/pages/InterviewPrep";
import SalaryCheck from "@/pages/SalaryCheck";
import StartupValidator from "@/pages/StartupValidator";
import Settings from "@/pages/Settings";
import Auth from "@/pages/Auth";
import AuthCallback from "@/pages/AuthCallback";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import NotFound from "@/pages/NotFound";
import Admin from "@/pages/Admin";
import About from "@/pages/About";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import Features from "@/pages/Features";
import AiResumeRoast from "@/pages/seo/AiResumeRoast";
import AiResumeRoastFree from "@/pages/seo/AiResumeRoastFree";
import SalaryCheckerFree from "@/pages/seo/SalaryCheckerFree";
import StartupIdeaValidator from "@/pages/seo/StartupIdeaValidator";
import FreeCoverLetterGenerator from "@/pages/seo/FreeCoverLetterGenerator";
import AtsResumeChecker from "@/pages/seo/AtsResumeChecker";
import LinkedInProfileReview from "@/pages/seo/LinkedInProfileReview";
import AiInterviewQuestions from "@/pages/seo/AiInterviewQuestions";
import ResumeSummaryGenerator from "@/pages/seo/ResumeSummaryGenerator";
import LinkedInHeadlineGenerator from "@/pages/seo/LinkedInHeadlineGenerator";
import AuraAgent from "@/pages/AuraAgent";
import Templates from "@/pages/Templates";
import JobFinder from "@/pages/JobFinder";
import JobTracker from "@/pages/JobTracker";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    // Capture ?ref=CODE from URL on first paint
    captureReferralFromUrl();
  }, []);

  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SignInProvider>
          <Routes>
            <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Features />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/ai-resume-roast" element={<AiResumeRoast />} />
            <Route path="/ai-resume-roast-free" element={<AiResumeRoastFree />} />
            <Route path="/salary-checker-free" element={<SalaryCheckerFree />} />
            <Route path="/startup-idea-validator" element={<StartupIdeaValidator />} />
            <Route path="/free-cover-letter-generator" element={<FreeCoverLetterGenerator />} />
            <Route path="/ats-resume-checker" element={<AtsResumeChecker />} />
            <Route path="/linkedin-profile-review" element={<LinkedInProfileReview />} />
            <Route path="/linkedin-headline-generator" element={<LinkedInHeadlineGenerator />} />
            <Route path="/resume-summary-generator" element={<ResumeSummaryGenerator />} />
            <Route path="/ai-interview-questions" element={<AiInterviewQuestions />} />

            {/* Public app-layout routes — visitors can preview the tool UI; running it gates on auth */}
            <Route element={<AppLayout />}>
              <Route path="/agent" element={<AuraAgent />} />
              <Route path="/resume-roast" element={<ResumeRoast />} />
            </Route>

            <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/resume-builder" element={<ResumeBuilder />} />
              <Route path="/templates" element={<Templates />} />
              <Route path="/jobs" element={<JobFinder />} />
              <Route path="/jobs/tracker" element={<JobTracker />} />
              <Route path="/seo-article-generator" element={<SeoArticleGenerator />} />
              <Route path="/business-plan" element={<BusinessPlan />} />
              <Route path="/side-hustle-ideas" element={<SideHustle />} />
              <Route path="/linkedin-roaster" element={<LinkedInRoaster />} />
              <Route path="/cover-letter" element={<CoverLetter />} />
              <Route path="/interview-prep" element={<InterviewPrep />} />
              <Route path="/salary-check" element={<SalaryCheck />} />
              <Route path="/startup-validator" element={<StartupValidator />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/pricing" element={<Navigate to="/dashboard" replace />} />
              <Route path="/admin" element={<Admin />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
          </SignInProvider>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
