
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SeoHead from "../components/public/SeoHead";
import LoadingPage from "../components/LoadingPage";


// LAYOUTS
import PublicLayout from "../layouts/PublicLayout";
import PrivateLayout from "../layouts/PrivateLayout";

// PRIVATE PAGES
const DashboardPage = lazy(() => import("../pages/app/DashboardPage"));
const ApplicationsPage = lazy(() => import("../pages/app/ApplicationsPage"));
const ApplicationDetailsPage = lazy(() => import("../pages/app/ApplicationDetailsPage"));
const ResumePage = lazy(() => import("../pages/app/ResumePage"));
const ResumeAnalyzerPage = lazy(() => import("../pages/app/ResumeAnalyzerPage"));
const InterviewsPage = lazy(() => import("../pages/app/InterviewsPage"));
const ChatBotPage = lazy(() => import("../pages/app/ChatBotPage"));
const SettingsPage = lazy(() => import("../pages/app/SettingsPage"));
const HelpCenterPage = lazy(() => import("../pages/app/HelpCenterPage"));

// PUBLIC PAGES
const LandingPage = lazy(() => import("../pages/public/LandingPage"));
const ContactPage = lazy(() => import("../pages/public/ContactPage"));
const TermsPage = lazy(() => import("../pages/public/TermsPage"));
const PrivacyPage = lazy(() => import("../pages/public/PrivacyPage"));
const SignInPage = lazy(() => import("../pages/public/SignInPage"));
const SignUpPage = lazy(() => import("../pages/public/SignUpPage"));

// AUTH PAGES
const VerifyEmail = lazy(() => import("../pages/auth/VerifyEmail"));
const CompleteProfile = lazy(() => import("../pages/auth/CompleteProfile"));
const PasswordResetPage = lazy(() => import("../pages/auth/PasswordResetPage"));

import {
  GuestRoute,
  ProtectedRoute,
  ProfileRoute,
} from "../components/auth/RouteGuards";

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-6xl font-bold text-blue-600">404</h1>
        <h2 className="mt-4 text-2xl font-bold">Page Not Found</h2>
        <p className="mt-3 text-gray-500">
          The page you're looking for doesn't exist.
        </p>
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <>
      <SeoHead />
      <Suspense fallback={<LoadingPage />}>
        <Routes>
          <Route path="/forgot-password" element={<PasswordResetPage />} />
          <Route path="/reset-password" element={<PasswordResetPage />} />

          {/* Logged-out users only */}
          <Route element={<GuestRoute />}>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/signin" element={<SignInPage />} />
              <Route path="/signup" element={<SignUpPage />} />
            </Route>

            <Route path="/verify-email" element={<VerifyEmail />} />
          </Route>

          {/* Logged-in users with incomplete profiles */}
          <Route element={<ProfileRoute />}>
            <Route
              path="/complete-profile"
              element={<CompleteProfile />}
            />
          </Route>

          {/* Logged-in users with completed profiles */}
          <Route element={<ProtectedRoute />}>
            <Route element={<PrivateLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/applications" element={<ApplicationsPage />} />
              <Route path="/applications/:applicationId" element={<ApplicationDetailsPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/resume/analyzer" element={<ResumeAnalyzerPage />} />
              <Route path="/interviews" element={<InterviewsPage />} />
              <Route path="/lumi-assists" element={<ChatBotPage />} />
              <Route path="/ai-assistant" element={<Navigate to="/lumi-assists" replace />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/help-center" element={<HelpCenterPage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default AppRoutes;
