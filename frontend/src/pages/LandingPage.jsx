import { Link } from "react-router-dom";
import HeroSection from "../components/landing/HeroSection";
import DashboardPreviewSection from "../components/landing/DashboardPreviewSection";
import FeatureHighlights from "../components/landing/FeatureHighlights";
import TechStackSection from "../components/landing/TechStackSection";
import LandingFooter from "../components/landing/LandingFooter";

export default function LandingPage() {
  return (
    <div className="landing-arena min-h-screen">
      {/* Sticky minimal nav for landing only */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-cyan-500/10 bg-slate-950/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <span className="bg-gradient-to-r from-cyan-200 to-sky-400 bg-clip-text text-lg font-black tracking-tight text-transparent">
            Cricket Auction Arena
          </span>
          <Link
            to="/auth"
            className="rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
          >
            Sign in
          </Link>
        </div>
      </header>

      <HeroSection />
      <DashboardPreviewSection />
      <FeatureHighlights />
      <TechStackSection />
      <LandingFooter />
    </div>
  );
}
