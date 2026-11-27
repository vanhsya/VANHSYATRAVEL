import React, { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/contexts/AppContext';
import { AuthProvider } from '@/contexts/AuthContext';
import Layout from '@/components/Layout';
const HomePage = lazy(() => import('@/pages/HomePage'));
const TourDetailPage = lazy(() => import('@/pages/TourDetailPage'));
const MeetupsPage = lazy(() => import('@/pages/MeetupsPage'));
const MeetupDetailPage = lazy(() => import('@/pages/MeetupDetailPage'));
const SocialClubPage = lazy(() => import('@/pages/SocialClubPage'));
const AdminDashboardPage = lazy(() => import('@/pages/AdminDashboardPage'));
const LegalPage = lazy(() => import('@/pages/LegalPage'));
const PartnersPage = lazy(() => import('@/pages/PartnersPage'));
const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));
const AIPlannerPage = lazy(() => import('@/pages/AIPlannerPage'));
const ReferAndEarnPage = lazy(() => import('@/pages/ReferAndEarnPage'));
const VRExperiencePage = lazy(() => import('@/pages/VRExperiencePage'));
const CommunityPage = lazy(() => import('@/pages/CommunityPage'));
const BlogsPage = lazy(() => import('@/pages/BlogsPage'));
const BlogDetailPage = lazy(() => import('@/pages/BlogDetailPage'));
const DailyRewardsPage = lazy(() => import('@/pages/DailyRewardsPage'));
const TreasureHuntPage = lazy(() => import('@/pages/TreasureHuntPage'));
const WhitepaperPage = lazy(() => import('@/pages/WhitepaperPage'));
const VynoWeb3Page = lazy(() => import('@/pages/VynoWeb3Page'));
const TravelHubPage = lazy(() => import('@/pages/TravelHubPage'));
const VenturesPage = lazy(() => import('@/pages/VenturesPage'));

const PageFallback = () => (
  <div className="min-h-[50vh] flex items-center justify-center text-sm text-[var(--text-secondary)]" role="status">
    Loading Vanhsya…
  </div>
);

function App() {
  return (
    <AppProvider>
      <AuthProvider>
        <HashRouter>
          <Layout>
            <Suspense fallback={<PageFallback />}>
              <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/book" element={<TravelHubPage />} />
              <Route path="/packages" element={<TravelHubPage />} />
              <Route path="/flights" element={<TravelHubPage />} />
              <Route path="/hotels" element={<TravelHubPage />} />
              <Route path="/buses" element={<TravelHubPage />} />
              <Route path="/ventures" element={<VenturesPage />} />
              <Route path="/invest" element={<VenturesPage />} />
              <Route path="/charity" element={<VenturesPage />} />
              <Route path="/couples" element={<VenturesPage />} />
              <Route path="/social-club" element={<SocialClubPage />} />
              <Route path="/join" element={<SocialClubPage />} />
              <Route path="/meetups" element={<MeetupsPage />} />
              <Route path="/meetups/:slug" element={<MeetupDetailPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="/legal" element={<LegalPage />} />
              <Route path="/privacy" element={<LegalPage initialSection="privacy" />} />
              <Route path="/guidelines" element={<LegalPage initialSection="guidelines" />} />
              <Route path="/ai-planner" element={<AIPlannerPage />} />
              <Route path="/vr-experience" element={<VRExperiencePage />} />
              <Route path="/treasure-hunt" element={<TreasureHuntPage />} />
              <Route path="/vyno" element={<VynoWeb3Page />} />
              <Route path="/web3" element={<VynoWeb3Page />} />
              <Route path="/whitepaper" element={<WhitepaperPage />} />
              <Route path="/tours/:slug" element={<TourDetailPage />} />
              <Route path="/blogs" element={<BlogsPage />} />
              <Route path="/blogs/:slug" element={<BlogDetailPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/partners/apply" element={<PartnersPage />} />
              <Route path="/refer-and-earn" element={<ReferAndEarnPage />} />
              <Route path="/daily-rewards" element={<DailyRewardsPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </HashRouter>
      </AuthProvider>
    </AppProvider>
  );
}

export default App;
