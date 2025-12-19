import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { Dashboard } from "./pages/Dashboard";
import { Background } from "./components/layout/Background";
import { Features } from "./pages/Features";
import { Pricing } from "./pages/Pricing";
import { UseCases } from "./pages/UseCases";
import "./index.css"; 

import { ClerkProvider, SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";

if (!import.meta.env.VITE_CLERK_PUBLISHABLE_KEY) {
  console.warn("Missing Publishable Key: Please set VITE_CLERK_PUBLISHABLE_KEY in your .env");
}

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

function App() {
  if (!clerkPubKey) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-gray-800 p-8 rounded-xl border border-red-500/20 shadow-2xl text-center">
            <h1 className="text-2xl font-bold text-red-400 mb-4">Configuration Required</h1>
            <p className="text-gray-300 mb-6">
                Authentication is enabled but the <code>VITE_CLERK_PUBLISHABLE_KEY</code> is missing.
            </p>
            <div className="bg-black/30 p-4 rounded-lg text-left text-sm font-mono text-gray-400 mb-6">
                <p className="mb-2 text-gray-500">// .env</p>
                VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
            </div>
            <p className="text-sm text-gray-500">
                Please add your Clerk Publishable Key to the .env file and restart the server.
            </p>
        </div>
      </div>
    );
  }

  return (
    <ClerkProvider publishableKey={clerkPubKey}>
      <div className="app-container bg-dark-bg min-h-screen text-white relative">
        <Background />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/use-cases" element={<UseCases />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </ClerkProvider>
  );
}

export default App;
