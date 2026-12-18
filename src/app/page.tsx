"use client";

import { useState, useEffect } from "react";
import AuthModal, { type AuthMode } from "@/components/authentication/Authmodal";
import Navbar from "@/components/landing/Navbar";
import UpdatesPanel from "@/components/landing/UpdatesPanel";
import ExploreExams from "@/components/landing/ExploreExams";
import ExamQuestionCard from "@/components/landing/ExamQuestionCard";
import HowItWorks from "@/components/landing/HowItWorks";
import Hero from "@/components/landing/main-landing/Hero";
import TestLibrary from "@/components/landing/main-landing/TestLibrary";
import Footer from "@/components/landing/main-landing/footer";
import Faq from "@/components/landing/main-landing/FaqSection";
import Testimonials from "@/components/landing/main-landing/Testimonials";
import About from "@/components/landing/main-landing/About";
import Leaderboard from "@/components/landing/main-landing/LeaderBoard";
import WhyUs from "@/components/landing/main-landing/whyUs";
import Features from "@/components/landing/main-landing/Features";
import Cta from "@/components/landing/main-landing/cta";

// ─── Data ─────────────────────────────────────────────────────────────────────






const WHY_US = [
  { icon: "🎯", title: "Built for Real Results", desc: "Every test mirrors the actual exam pattern, marking scheme, and difficulty curve.", corner: "top-left" },
  { icon: "⚡", title: "Instant Feedback", desc: "See your score, rank, and weak topics the moment you submit — no waiting.", corner: "top-right" },
  { icon: "🧭", title: "Guided Preparation", desc: "Personalized recommendations on what to practice next, based on your gaps.", corner: "bottom-left" },
  { icon: "🌐", title: "Learn Your Way", desc: "Available in 8 Indian languages, on any device, whenever you have time.", corner: "bottom-right" },
];




// ─── Why Prathamik ─────────────────────────────────────────────────────────







// ─── Main Page ────────────────────────────────────────────────────────────────

export default function LandingPage() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("signin");

  const openAuthModal = (mode: AuthMode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };


  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <Navbar onAuthOpen={openAuthModal} />
      <UpdatesPanel />


<Hero/>
      {/* ── Explore Exams (new) ──────────────────────────────────── */}
      <ExploreExams />

   <TestLibrary/>

   {/* ── How It Works (new) ───────────────────────────────────── */}
      <HowItWorks />
      {/* ── Features ─────────────────────────────────────────────── */}
   <Features/>
<WhyUs/>      {/* ── Toppers Leaderboard ───────────────────────────────────── */}
 <Leaderboard/>

     <About/>


     <Testimonials/>


<Faq/>
      {/* ── CTA ──────────────────────────────────────────────────── */}
    <Cta/>
   <Footer/>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} initialMode={authMode} />
    </div>
  );
}