"use client";

import { useState, useEffect } from "react";
import { SignInForm } from "@/components/auth/SignInForm";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { useAuthSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import type { AuthMode } from "@/types/auth";

export default function AuthPage() {
  const { data: session, isPending } = useAuthSession();
  const router = useRouter();
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [isLoading, setIsLoading] = useState(true);

  // Redirect if already authenticated
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    
    if (session && !isPending) {
      router.push("/");
      router.refresh();
    }

    return () => clearTimeout(timer);
  }, [session, isPending, router]);

  const handleAuthSuccess = () => {
    router.push("/");
    router.refresh();
  };

  if (isPending || isLoading) {
    return (
      <main className="min-h-screen bg-[#FEFEFB] dark:bg-[#1E1E1E] flex items-center justify-center p-4">
        <div className="w-full max-w-md mx-auto">
          <div className="bg-white dark:bg-[#232323] rounded-[24px] shadow-lg border border-[#A3A3B9]/20 dark:border-[#53462b] p-8">
            {/* Header Skeleton */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <Skeleton className="w-12 h-12 rounded-full mr-3" />
                <Skeleton className="h-8 w-40 rounded" />
              </div>
              <Skeleton className="h-4 w-64 mx-auto rounded" />
            </div>
            
            {/* Tab Skeleton */}
            <div className="flex mb-8 bg-[#F5F5F5] dark:bg-[#2A2A2A] rounded-[12px] p-1">
              <Skeleton className="flex-1 h-10 rounded-[8px] mr-1" />
              <Skeleton className="flex-1 h-10 rounded-[8px] ml-1" />
            </div>
            
            {/* Form Skeleton */}
            <div className="space-y-6">
              <div>
                <Skeleton className="h-4 w-20 mb-2 rounded" />
                <Skeleton className="h-12 w-full rounded-[12px]" />
              </div>
              <div>
                <Skeleton className="h-4 w-20 mb-2 rounded" />
                <Skeleton className="h-12 w-full rounded-[12px]" />
              </div>
              <Skeleton className="h-12 w-full rounded-[12px]" />
            </div>
            
            <div className="mt-8 text-center">
              <Skeleton className="h-4 w-48 mx-auto rounded" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (session) {
    return null; // Will redirect
  }

  return (
    <main className="min-h-screen bg-[#FEFEFB] dark:bg-[#1E1E1E] flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white dark:bg-[#232323] rounded-[24px] shadow-lg border border-[#A3A3B9]/20 dark:border-[#53462b] p-8">
          
          {/* Tab Navigation */}
          <div className="flex mb-8 bg-[#F5F5F5] dark:bg-[#2A2A2A] rounded-[12px] p-1">
            <button
              onClick={() => setAuthMode("signin")}
              className={`flex-1 py-2 px-4 rounded-[8px] font-medium transition-all duration-200 ${
                authMode === "signin"
                  ? "bg-[#44BBA4] dark:bg-[#59D1BA] text-white shadow-sm"
                  : "text-[#5B6097] dark:text-[#A3A3B9] hover:text-[#44BBA4] dark:hover:text-[#59D1BA]"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setAuthMode("signup")}
              className={`flex-1 py-2 px-4 rounded-[8px] font-medium transition-all duration-200 ${
                authMode === "signup"
                  ? "bg-[#44BBA4] dark:bg-[#59D1BA] text-white shadow-sm"
                  : "text-[#5B6097] dark:text-[#A3A3B9] hover:text-[#44BBA4] dark:hover:text-[#59D1BA]"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form Content */}
          <div className="transition-all duration-300 ease-in-out">
            {authMode === "signin" ? (
              <SignInForm
                onSuccess={handleAuthSuccess}
                onSwitchToSignUp={() => setAuthMode("signup")}
              />
            ) : (
              <SignUpForm
                onSuccess={handleAuthSuccess}
                onSwitchToSignIn={() => setAuthMode("signin")}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-[#A3A3B9] text-sm">
            By continuing, you agree to our{" "}
            <a href="#" className="text-[#FDBF46] dark:text-[#FFD26F] hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#FDBF46] dark:text-[#FFD26F] hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}