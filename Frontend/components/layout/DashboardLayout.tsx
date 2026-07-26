"use client";

import React from "react";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WalletModal } from "@/components/wallet/WalletModal";
import { ToastContainer } from "@/components/ui/toast";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-white">
      {/* Top Navbar */}
      <Navbar isHero={false} />

      {/* Body with Sidebar and Main Content */}
      <div className="flex-1 flex w-full relative">
        <Sidebar />
        
        <main className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
          <div className="flex-1 p-4 sm:p-6 md:p-10 max-w-7xl w-full mx-auto">
            {children}
          </div>
          <Footer />
        </main>
      </div>

      {/* Global Modals & Toasts */}
      <WalletModal />
      <ToastContainer />
    </div>
  );
}
