import React from 'react';
import { WardrobeProvider, useWardrobe } from './context/WardrobeContext';
import Sidebar from './components/common/Sidebar';
import Navbar from './components/common/Navbar';
import MobileNav from './components/common/MobileNav';
import Toast from './components/common/Toast';
import DashboardView from './components/dashboard/DashboardView';
import WardrobeView from './components/wardrobe/WardrobeView';
import AddEditClothingView from './components/clothing/AddEditClothingView';
import OutfitCreatorView from './components/outfits/OutfitCreatorView';
import OutfitCalendarView from './components/calendar/OutfitCalendarView';
import WardrobeInsightsView from './components/insights/WardrobeInsightsView';
import MyProfileView from './components/profile/MyProfileView';
import WelcomeAuthView from './components/auth/WelcomeAuthView';

function MainLayout() {
  const { activeTab, toast, userProfile, loading } = useWardrobe();

  // If new user has not completed welcome or signed in, show WelcomeAuthView
  if (!loading && !userProfile) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] text-[#403A34]">
        <WelcomeAuthView />
        <Toast toast={toast} onClose={() => {}} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#403A34] flex flex-col">
      {/* Top Mobile Navbar */}
      <Navbar />

      <div className="flex-1 flex">
        {/* Desktop Left Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 lg:pl-72 flex flex-col min-w-0">
          <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'wardrobe' && <WardrobeView />}
            {activeTab === 'outfits' && <OutfitCreatorView />}
            {activeTab === 'calendar' && <OutfitCalendarView />}
            {activeTab === 'insights' && <WardrobeInsightsView />}
            {activeTab === 'profile' && <MyProfileView />}
            {(activeTab === 'add' || activeTab === 'edit') && (
              <AddEditClothingView />
            )}
          </div>

          {/* Editorial Footer */}
          <footer className="mt-auto border-t border-[#E9DED2] py-6 px-4 sm:px-8 text-center text-xs text-[#8E8478] bg-white/40">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-[#403A34] text-sm">
                  Musewear
                </span>
                <span className="text-[#82917E]">•</span>
                <span className="italic">Your Wardrobe, Your Muse.</span>
              </div>
              <p>
                Milestone 2 • Week 3 Edition • Digital Wardrobe & Styling Studio
              </p>
            </div>
          </footer>
        </main>
      </div>

      {/* Bottom Mobile Navigation */}
      <MobileNav />

      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => {}} />
    </div>
  );
}

export default function App() {
  return (
    <WardrobeProvider>
      <MainLayout />
    </WardrobeProvider>
  );
}
