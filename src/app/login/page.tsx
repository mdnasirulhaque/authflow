"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Shield, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [region, setRegion] = React.useState("APAC");
  const [soeid, setSoeid] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    // If login is disabled via env, redirect to dashboard immediately
    if (process.env.NEXT_PUBLIC_DISABLE_LOGIN === "true") {
      router.replace("/");
    }
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock authentication delay
    setTimeout(() => {
      localStorage.setItem("authflow_session", JSON.stringify({ 
        soeid: soeid.toUpperCase(), 
        region,
        loginTime: new Date().toISOString()
      }));
      router.push("/");
    }, 800);
  };

  if (process.env.NEXT_PUBLIC_DISABLE_LOGIN === "true") {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none overflow-hidden">
        <Shield className="absolute -top-20 -left-20 h-96 w-96 text-primary" />
        <Lock className="absolute -bottom-20 -right-20 h-96 w-96 text-primary" />
      </div>

      <Card className="w-full max-w-md shadow-2xl z-10 border-t-4 border-t-primary">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="rounded-xl bg-primary p-3 shadow-lg shadow-primary/20">
              <Shield className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">AuthFlow Gateway</CardTitle>
          <CardDescription>
            Authorized access only. Please sign in with your enterprise credentials.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="region">Geographic Region</Label>
              <Select value={region} onValueChange={setRegion}>
                <SelectTrigger id="region" className="bg-slate-50/50">
                  <SelectValue placeholder="Select region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="APAC">APAC (Asia Pacific)</SelectItem>
                  <SelectItem value="NAM">NAM (North America)</SelectItem>
                  <SelectItem value="EMEA">EMEA (Europe, Middle East, Africa)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="soeid">SOEID</Label>
              <Input 
                id="soeid" 
                placeholder="Enter SOEID (e.g. AB12345)" 
                value={soeid}
                onChange={(e) => setSoeid(e.target.value)}
                required
                className="font-mono uppercase bg-slate-50/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Desktop Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                className="bg-slate-50/50"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full font-semibold h-11" disabled={isLoading}>
              {isLoading ? "Authenticating..." : "Sign In to Gateway"}
            </Button>
            <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest">
              Secure Session Enabled
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
