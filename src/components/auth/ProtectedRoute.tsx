"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { Skeleton } from "@/components/ui/skeleton";

interface ProtectedRouteProps {
  children: ReactNode;
  fallback?: ReactNode;
  redirectTo?: string;
}

export function ProtectedRoute({ 
  children, 
  fallback, 
  redirectTo = "/auth" 
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push(redirectTo);
    }
  }, [isLoading, isAuthenticated, router, redirectTo]);

  if (isLoading) {
    return fallback || <ProtectedRouteSkeleton />;
  }

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  return <>{children}</>;
}

function ProtectedRouteSkeleton() {
  return (
    <div className="min-h-screen bg-[#FEFEFB] dark:bg-[#1E1E1E] p-4">
      {/* Navbar Skeleton */}
      <nav className="h-[71px] flex px-3 items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Skeleton className="w-[37px] h-[37px] rounded-full" />
          <Skeleton className="h-6 w-24 rounded" />
        </div>
        <Skeleton className="w-10 h-10 rounded" />
      </nav>

      {/* Header Skeleton */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-3 p-3 my-2">
        <Skeleton className="w-full md:w-[385px] h-[49px] rounded-[49.41px]" />
        <div className="flex flex-wrap gap-2 w-full md:w-auto justify-center">
          <Skeleton className="w-[70px] h-[40px] rounded" />
          <Skeleton className="w-[90px] h-[40px] rounded" />
          <Skeleton className="w-[110px] h-[40px] rounded" />
          <Skeleton className="w-[90px] h-[40px] rounded" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="w-full flex flex-col items-center">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton 
            key={i}
            className="w-full max-w-2xl sm:max-w-3xl h-[70px] sm:h-[85px] rounded-[44px] mb-4" 
          />
        ))}
      </div>
    </div>
  );
}