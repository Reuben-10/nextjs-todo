"use client";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import TodoListClient from "@/components/TodoListClient";

export default function ProtectedHome() {
  return (
    <ProtectedRoute>
      <TodoListClient />
    </ProtectedRoute>
  );
}