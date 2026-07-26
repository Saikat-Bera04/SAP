import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { WorkflowSection } from "@/components/home/WorkflowSection";
import { FeatureCards } from "@/components/home/FeatureCards";
import { Footer } from "@/components/layout/Footer";
import { WalletModal } from "@/components/wallet/WalletModal";
import { ToastContainer } from "@/components/ui/toast";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
      {/* Full-viewport cinematic hero */}
      <HeroSection />

      {/* Protocol Workflow Breakdown */}
      <WorkflowSection />

      {/* Trustless Feature Grid */}
      <FeatureCards />

      {/* Footer */}
      <Footer />

      {/* Global Modals & Notifications */}
      <WalletModal />
      <ToastContainer />
    </main>
  );
}
