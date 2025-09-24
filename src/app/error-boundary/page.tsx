"use client"

import { useEffect } from "react";
import ErrorBoundary from "@/components/ErrorBoundary";

const ThrowError = () => {
	useEffect(() => {
		throw new Error("This is a test error for the Error Boundary!");
	}, []);
	return null;
};

export default function ErrorBoundaryPage() {
	return (
		<ErrorBoundary>
			<ThrowError />
		</ErrorBoundary>
	);
}
