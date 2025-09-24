"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { signUp, signInWithSocial } from "@/lib/auth-client";
import { validateEmail, validatePassword, validateName, validateConfirmPassword } from "@/types/auth";
import type { SignUpFormData } from "@/types/auth";
import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";

interface SignUpFormProps {
  onSuccess?: () => void;
  onSwitchToSignIn?: () => void;
}

export function SignUpForm({ onSuccess, onSwitchToSignIn }: SignUpFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<SignUpFormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Partial<SignUpFormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [generalError, setGeneralError] = useState<string>("");

  const handleInputChange = (field: keyof SignUpFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
    if (generalError) setGeneralError("");
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<SignUpFormData> = {};
    
    const nameError = validateName(formData.name);
    if (nameError) newErrors.name = nameError;
    
    const emailError = validateEmail(formData.email);
    if (emailError) newErrors.email = emailError;
    
    const passwordError = validatePassword(formData.password);
    if (passwordError) newErrors.password = passwordError;
    
    const confirmPasswordError = validateConfirmPassword(formData.password, formData.confirmPassword);
    if (confirmPasswordError) newErrors.confirmPassword = confirmPasswordError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setGeneralError("");

    try {
      const result = await signUp.email({
        email: formData.email,
        password: formData.password,
        name: formData.name,
      });

      if (result.error) {
        setGeneralError(result.error.message || "Sign up failed. Please try again.");
      } else {
        // Success
        onSuccess?.();
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      console.error("Sign up error:", error);
      setGeneralError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialSignUp = async (provider: "google" | "github") => {
    setGeneralError("");
    if (provider === "google") setIsGoogleLoading(true);
    if (provider === "github") setIsGithubLoading(true);
    try {
      // Social flows are same for sign in/up, use helper to avoid TS issues
      const res = await signInWithSocial(provider);
      if ((res as any)?.error) {
        setGeneralError((res as any).error?.message || `Could not continue with ${provider}.`);
      }
    } catch (err) {
      console.error(`${provider} social auth error:`, err);
      setGeneralError(`An unexpected error occurred with ${provider}. Please try again.`);
    } finally {
      setIsGoogleLoading(false);
      setIsGithubLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <img
            src="/assets/quill_todo.svg"
            alt="Todo List Logo"
            className="w-12 h-12 mr-3"
          />
          <h1 className="text-2xl font-bold text-[#5B6097] dark:text-[#E5E6FF]">
            Create Account
          </h1>
        </div>
        <p className="text-[#A3A3B9] text-base">
          Join us and start organizing your todos
        </p>
      </div>

      {/* General Error */}
      {generalError && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
          <p className="text-red-600 dark:text-red-400 text-sm font-medium">
            {generalError}
          </p>
        </div>
      )}

      {/* Social Providers */}
      <div className="space-y-3 mb-8">
        <Button
          type="button"
          onClick={() => handleSocialSignUp("google")}
          disabled={isGoogleLoading}
          className="w-full bg-white text-[#5B6097] border border-[#A3A3B9] hover:bg-[#F5F5F5] dark:bg-[#1E1E1E] dark:text-[#E5E6FF] dark:border-[#3A3A3A] dark:hover:bg-[#2A2A2A] rounded-[12px]"
          variant="outline"
        >
          {isGoogleLoading ? (
            <div className="flex items-center justify-center">
              <Icon icon="eos-icons:loading" className="w-5 h-5 mr-2" />
              Continue with Google...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <Icon icon="logos:google-icon" className="w-5 h-5 mr-2" />
              Continue with Google
            </div>
          )}
        </Button>
        <Button
          type="button"
          onClick={() => handleSocialSignUp("github")}
          disabled={isGithubLoading}
          className="w-full bg-white text-[#5B6097] border border-[#A3A3B9] hover:bg-[#F5F5F5] dark:bg-[#1E1E1E] dark:text-[#E5E6FF] dark:border-[#3A3A3A] dark:hover:bg-[#2A2A2A] rounded-[12px]"
          variant="outline"
        >
          {isGithubLoading ? (
            <div className="flex items-center justify-center">
              <Icon icon="eos-icons:loading" className="w-5 h-5 mr-2" />
              Continue with GitHub...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <Icon icon="mdi:github" className="w-5 h-5 mr-2" />
              Continue with GitHub
            </div>
          )}
        </Button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[#5B6097] dark:text-[#E5E6FF] mb-2">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            className="w-full px-4 py-3 border border-[#A3A3B9] rounded-[12px] focus:outline-none focus:border-[#FDBF46] dark:focus:border-[#FFD26F] bg-[#FEFEFB] dark:bg-[#1E1E1E] text-[#5B6097] dark:text-[#F1F2F9] placeholder-[#A3A3B9] transition-colors"
            placeholder="Enter your full name"
            required
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500 dark:text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#5B6097] dark:text-[#E5E6FF] mb-2">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className="w-full px-4 py-3 border border-[#A3A3B9] rounded-[12px] focus:outline-none focus:border-[#FDBF46] dark:focus:border-[#FFD26F] bg-[#FEFEFB] dark:bg-[#1E1E1E] text-[#5B6097] dark:text-[#F1F2F9] placeholder-[#A3A3B9] transition-colors"
            placeholder="Enter your email"
            required
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500 dark:text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-[#5B6097] dark:text-[#E5E6FF] mb-2">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className="w-full px-4 py-3 pr-12 border border-[#A3A3B9] rounded-[12px] focus:outline-none focus:border-[#FDBF46] dark:focus:border-[#FFD26F] bg-[#FEFEFB] dark:bg-[#1E1E1E] text-[#5B6097] dark:text-[#F1F2F9] placeholder-[#A3A3B9] transition-colors"
              placeholder="Create a password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#A3A3B9] hover:text-[#5B6097] dark:hover:text-[#E5E6FF] transition-colors"
            >
              <Icon 
                icon={showPassword ? "mdi:eye-off" : "mdi:eye"} 
                width="20" 
                height="20" 
              />
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-sm text-red-500 dark:text-red-400">
              {errors.password}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#5B6097] dark:text-[#E5E6FF] mb-2">
            Confirm Password
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
              className="w-full px-4 py-3 pr-12 border border-[#A3A3B9] rounded-[12px] focus:outline-none focus:border-[#FDBF46] dark:focus:border-[#FFD26F] bg-[#FEFEFB] dark:bg-[#1E1E1E] text-[#5B6097] dark:text-[#F1F2F9] placeholder-[#A3A3B9] transition-colors"
              placeholder="Confirm your password"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#A3A3B9] hover:text-[#5B6097] dark:hover:text-[#E5E6FF] transition-colors"
            >
              <Icon 
                icon={showConfirmPassword ? "mdi:eye-off" : "mdi:eye"} 
                width="20" 
                height="20" 
              />
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-500 dark:text-red-400">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#44BBA4] hover:bg-[#3ba693] dark:bg-[#59D1BA] dark:hover:bg-[#4bc4a8] text-white font-semibold py-3 px-6 rounded-[12px] transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <Icon icon="eos-icons:loading" className="w-5 h-5 mr-2" />
              Creating Account...
            </div>
          ) : (
            "Create Account"
          )}
        </Button>
      </form>

      {/* Switch to Sign In */}
      <div className="mt-8 text-center">
        <p className="text-[#A3A3B9] text-sm">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToSignIn}
            className="text-[#FDBF46] dark:text-[#FFD26F] font-semibold hover:underline transition-colors"
          >
            Sign in here
          </button>
        </p>
      </div>
    </div>
  );
}