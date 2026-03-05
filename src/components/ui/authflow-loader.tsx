"use client";

import * as React from "react";
import { Shield, Loader2 } from "lucide-react";

export function AuthFlowLoader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground animate-in fade-in duration-500">
      <div className="relative flex items-center justify-center">
        {/* Pulsing background effect */}
        <div className="absolute h-24 w-24 animate-ping rounded-full bg-primary/10" />
        <div className="absolute h-16 w-16 animate-pulse rounded-full bg-primary/20" />
        
        {/* Branded Icon */}
        <div className="relative z-10 rounded-2xl bg-primary p-5 shadow-2xl shadow-primary/30">
          <Shield className="h-10 w-10 text-primary-foreground" />
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-3">
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-bold tracking-tight font-headline">AuthFlow</h2>
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Enterprise Gateway</span>
        </div>
        
        <div className="flex items-center gap-2 rounded-full bg-muted/50 px-4 py-1.5 border border-border/50">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
          <span className="text-xs font-medium text-muted-foreground">Verifying secure session...</span>
        </div>
      </div>

      {/* Security Breadcrumbs */}
      <div className="fixed bottom-8 flex gap-8 opacity-30">
        <div className="flex items-center gap-1.5">
          <div className="h-1 w-1 rounded-full bg-primary" />
          <span className="text-[8px] font-bold uppercase tracking-widest">TLS 1.3</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-1 w-1 rounded-full bg-primary" />
          <span className="text-[8px] font-bold uppercase tracking-widest">AES-256</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-1 w-1 rounded-full bg-primary" />
          <span className="text-[8px] font-bold uppercase tracking-widest">MFA Ready</span>
        </div>
      </div>
    </div>
  );
}
