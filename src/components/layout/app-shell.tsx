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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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
      // 1. Check if login is disabled via environment variable
      if (process.env.NEXT_PUBLIC_DISABLE_LOGIN === "true") {
        setIsAuthenticated(true);
        setUser({ soeid: "DEV_USER", region: "LOCAL" });
        return;
      }

      // 2. Check for local session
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

    checkAuth();
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem("authflow_session");
    setIsAuthenticated(false);
    router.replace("/login");
  };

  // Prevent flash of content during auth check
  if (isAuthenticated === null && process.env.NEXT_PUBLIC_DISABLE_LOGIN !== "true") {
    return <div className="min-h-screen bg-background" />;
  }

  // If on login page, just show children without the shell
  if (pathname === "/login") {
    return <>{children}</>;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground">
        <Sidebar collapsible="icon" className="border-r border-sidebar-border">
          <SidebarHeader className="p-2">
            <div className="flex items-center gap-3 px-1">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Shield className="h-5 w-5" />
              </div>
              <div className="flex flex-col group-data-[state=collapsed]:hidden overflow-hidden">
                <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap font-headline">AuthFlow</span>
                <span className="text-[10px] text-sidebar-foreground/60 whitespace-nowrap uppercase tracking-wider font-semibold">Gateway Admin</span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent className="px-2">
            <SidebarMenu>
              {NAV_ITEMS.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.name}
                    className={cn(
                      "transition-colors",
                      pathname === item.href 
                        ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                        : "hover:bg-sidebar-accent/50"
                    )}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span className="group-data-[state=collapsed]:hidden">{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-2">
            <div className="rounded-lg bg-sidebar-border/30 p-2 group-data-[state=collapsed]:flex group-data-[state=collapsed]:items-center group-data-[state=collapsed]:justify-center">
              <div className="group-data-[state=collapsed]:hidden">
                <p className="text-[10px] uppercase tracking-wider text-sidebar-foreground/40 font-bold">Status</p>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-medium">Gateway Active</span>
                </div>
              </div>
              <div className="hidden group-data-[state=collapsed]:block">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 md:px-6 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <Separator orientation="vertical" className="h-4" />
              <h1 className="text-xs md:text-sm font-semibold text-muted-foreground uppercase tracking-widest truncate max-w-[150px] md:max-w-none">
                {NAV_ITEMS.find(i => i.href === pathname)?.name || "AuthFlow"}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter leading-none">{user?.region}</span>
                <span className="text-xs font-mono font-bold text-primary">{user?.soeid}</span>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2 px-1 md:px-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary border border-primary/20">
                      {user?.soeid?.substring(0, 2).toUpperCase() || "JD"}
                    </div>
                    <ChevronDown className="h-4 w-4 text-muted-foreground hidden md:block" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">{user?.soeid}</span>
                      <span className="text-xs text-muted-foreground font-normal">{user?.region} Region</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive focus:text-destructive cursor-pointer" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-10">
            <div className="w-full space-y-8 animate-in fade-in duration-500">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
