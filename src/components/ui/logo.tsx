"use client";

import { Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconClassName?: string;
  variant?: "default" | "large";
}

export const Logo = ({ className, iconClassName, variant = "default" }: LogoProps) => {
  const containerClasses = variant === "large" 
    ? "h-16 w-16 rounded-2xl p-4 shadow-2xl shadow-primary/30" 
    : "h-8 w-8 rounded-lg p-1.5 shadow-lg shadow-primary/20";
    
  const iconClasses = variant === "large" ? "h-8 w-8" : "h-5 w-5";

  return (
    <div className={cn(
      "flex shrink-0 items-center justify-center bg-primary text-primary-foreground transition-all duration-300",
      containerClasses,
      className
    )}>
      <Shield className={cn(iconClasses, iconClassName)} />
    </div>
  );
};
