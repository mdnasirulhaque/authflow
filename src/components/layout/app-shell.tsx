"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Settings2, 
  Link2, 
  Shield,
  LogOut,
  ChevronDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider,
  SidebarTrigger,
  SidebarInset
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AuthFlowLoader } from "@/components/ui/authflow-loader";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Policy Management", href: "/policies", icon: Settings2 },
  { name: "Callbacks", href: "/callbacks", icon: Link2 },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean | null>(null);
  const [user, setUser] = React.useState<{ soeid: string; region: string } | null>(null);

  React.useEffect(() => {
    const checkAuth = () => {
      if (process.env.NEXT_PUBLIC_DISABLE_LOGIN === "true") {
        setIsAuthenticated(true);
        setUser({ soeid: "DEV_USER", region: "LOCAL" });
        return;
      }

      const session = localStorage.getItem("authflow_session");
      if (session) {
        setIsAuthenticated(true);
        setUser(JSON.parse(session));
      } else {
        setIsAuthenticated(false);
        if (pathname !== "/login") {
          router.replace("/login");
        }
      }
    };

    const timer = setTimeout(checkAuth, 800);
    return () => clearTimeout(timer);
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem("authflow_session");
    setIsAuthenticated(false);
    router.replace("/login");
  };

  if (isAuthenticated === null && process.env.NEXT_PUBLIC_DISABLE_LOGIN !== "true") {
    return <AuthFlowLoader />;
  }

  if (pathname === "/login") {
    return <>{children}</>;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground">
        <Sidebar collapsible="icon" className="border-r border-sidebar-border">
          <SidebarHeader className="p-4 group-data-[state=collapsed]:p-2 transition-all duration-300">
            <div className="flex items-center gap-3 px-0.5 group-data-[state=collapsed]:px-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                <Shield className="h-5 w-5" />
              </div>
              <div className="flex flex-col group-data-[state=collapsed]:hidden overflow-hidden">
                <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap font-headline leading-tight">AuthFlow</span>
                <span className="text-[10px] text-sidebar-foreground/60 whitespace-nowrap uppercase tracking-wider font-semibold">Gateway Admin</span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent className="px-4 group-data-[state=collapsed]:px-2 transition-all duration-300">
            <SidebarMenu className="gap-2">
              {NAV_ITEMS.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.name}
                    className={cn(
                      "transition-colors",
                      pathname === item.href 
                        ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm" 
                        : "hover:bg-sidebar-accent/50"
                    )}
                  >
                    <Link href={item.href}>
                      <item.icon className={cn(pathname === item.href ? "text-primary-foreground" : "text-sidebar-foreground/70")} />
                      <span className="group-data-[state=collapsed]:hidden font-medium">{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4 group-data-[state=collapsed]:p-2 transition-all duration-300">
            <div className="rounded-xl bg-sidebar-border/20 p-3 group-data-[state=collapsed]:p-2 group-data-[state=collapsed]:flex group-data-[state=collapsed]:items-center group-data-[state=collapsed]:justify-center transition-all">
              <div className="group-data-[state=collapsed]:hidden">
                <p className="text-[9px] uppercase tracking-widest text-sidebar-foreground/40 font-bold px-1">Gateway API</p>
                <div className="mt-1 flex items-center gap-2 px-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                  <span className="text-[11px] font-semibold text-sidebar-foreground/80">Active</span>
                </div>
              </div>
              <div className="hidden group-data-[state=collapsed]:block">
                <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 md:px-6 backdrop-blur-md">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-accent transition-colors" />
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-2">
                <h1 className="text-xs md:text-sm font-bold text-foreground uppercase tracking-widest truncate max-w-[150px] md:max-w-none">
                  {NAV_ITEMS.find(i => i.href === pathname)?.name || "System"}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest leading-none mb-0.5">{user?.region}</span>
                <span className="text-xs font-mono font-bold text-primary">{user?.soeid}</span>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2 px-1 md:px-2 rounded-full hover:bg-muted transition-all">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary border border-primary/20 shadow-sm">
                      {user?.soeid?.substring(0, 2).toUpperCase() || "JD"}
                    </div>
                    <ChevronDown className="h-3 w-3 text-muted-foreground hidden md:block" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 mt-1 shadow-xl border-border/50">
                  <DropdownMenuLabel>
                    <div className="flex flex-col py-0.5">
                      <span className="text-sm font-bold tracking-tight">{user?.soeid}</span>
                      <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">{user?.region} Region</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer transition-colors" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span className="font-semibold">Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-10">
            <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
