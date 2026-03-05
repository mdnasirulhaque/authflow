"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Link2, Settings2, ArrowUpRight, Zap, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

const Home = () => {
  const [stats, setStats] = React.useState({ policies: 0, callbacks: 0, latency: '...', requests: '...' });
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        const json = await res.json();
        if (json.success) {
          setStats({
            policies: json.data.policies,
            callbacks: json.data.callbacks,
            latency: json.data.latency,
            requests: json.data.requests24h
          });
        }
      } catch (e) {
        console.error("Failed to fetch dashboard stats", e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    {
      title: "Active Policies",
      value: stats.policies,
      description: "Custom approval workflows",
      icon: Settings2,
      href: "/policies",
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      title: "Callbacks",
      value: stats.callbacks,
      description: "Registered system integrations",
      icon: Link2,
      href: "/callbacks",
      color: "text-purple-500",
      bg: "bg-purple-50"
    },
    {
      title: "Gateway Status",
      value: "Healthy",
      description: `API response latency: ${stats.latency}`,
      icon: Zap,
      href: "#",
      color: "text-green-500",
      bg: "bg-green-50"
    },
    {
      title: "Requests (24h)",
      value: stats.requests,
      description: "+12% from yesterday",
      icon: Activity,
      href: "#",
      color: "text-orange-500",
      bg: "bg-orange-50"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
        <p className="text-muted-foreground max-w-2xl">
          AuthFlow centralizes your enterprise approval routing and policy enforcement through a unified gateway API.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.title} className="authflow-card overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <div className={cn("p-2 rounded-full", card.bg)}>
                <card.icon className={cn("h-4 w-4", card.color)} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isLoading ? <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /> : card.value}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {card.description}
              </p>
              <Button asChild variant="ghost" size="sm" className="w-full mt-4 h-8 justify-between text-xs font-semibold hover:bg-muted">
                <Link href={card.href}>
                  View Details
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Gateway Quick Test</CardTitle>
            <CardDescription>Simulate a secure approval request to the Gateway API.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg bg-muted/50 border font-mono text-xs">
              <span className="text-blue-500">POST</span> /api/approval<br/>
              <span className="text-gray-500">{`{`}</span><br/>
              &nbsp;&nbsp;<span className="text-orange-500">&quot;clientId&quot;</span>: <span className="text-green-600">&quot;APP_001&quot;</span>,<br/>
              &nbsp;&nbsp;<span className="text-orange-500">&quot;policyId&quot;</span>: <span className="text-green-600">&quot;POL_STD&quot;</span>,<br/>
              &nbsp;&nbsp;<span className="text-orange-500">&quot;requestId&quot;</span>: <span className="text-green-600">&quot;REQ_123&quot;</span><br/>
              <span className="text-gray-500">{`}`}</span>
            </div>
            <Button className="w-full">Run Test Request</Button>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>API Integration</CardTitle>
            <CardDescription>The system is currently communicating with the Mock API Layer.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-md bg-primary/5 border border-primary/10">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-medium text-primary uppercase tracking-wider">Direct API Connected</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Persistence Engine has been decommissioned. All dashboard cards and lists are now populated via asynchronous 
                Next.js API route fetches to simulate real-world enterprise integration.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Home;
