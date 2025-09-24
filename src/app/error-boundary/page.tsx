"use client"

import ErrorBoundary from "@/components/ErrorBoundary";

const ThrowError = () => {
  throw new Error("This is a test error for the Error Boundary!");
};

export default function ErrorBoundaryPage() {
  return (
    <ErrorBoundary>
      <ThrowError />
    </ErrorBoundary>
  );
}
