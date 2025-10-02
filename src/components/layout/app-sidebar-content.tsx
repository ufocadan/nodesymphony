
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cpu, Database, Waypoints, BookOpen, Code, PanelLeft, Rabbit, Share2, Shield, Package, TestTube, Cloud, Webhook, FileJson, UserCheck } from "lucide-react";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const menuItems = [
  { href: "/dashboard", label: "Event Loop", icon: Cpu },
  { href: "/dashboard/streams", label: "Data Streams", icon: Waypoints },
  { href: "/dashboard/messaging", label: "Message Queues", icon: Rabbit },
  { href: "/dashboard/microservices", label: "Microservices", icon: Share2 },
  { href: "/dashboard/security", label: "Security", icon: Shield },
  { href: "/dashboard/deployment", label: "Deployment", icon: Package },
  { href: "/dashboard/testing", label: "Testing", icon: TestTube },
  { href: "/dashboard/cloud", label: "Cloud Services", icon: Cloud },
  { href: "/dashboard/integrations", label: "API Integrations", icon: Webhook },
  { href: "/dashboard/api-docs", label: "REST API", icon: Code },
  { href: "/dashboard/database", label: "Database", icon: Database },
  { href: "/dashboard/patterns", label: "Design Patterns", icon: BookOpen },
  { href: "/dashboard/prototyping", label: "Prototyping", icon: FileJson },
  { href: "/dashboard/professional-skills", label: "Professional Skills", icon: UserCheck },
];

export function AppSidebarContent() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold text-sidebar-foreground">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary shrink-0">
              <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M2 7L12 12M12 22V12M22 7L12 12M17 4.5L7 9.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
            <span className="truncate group-data-[collapsible=icon]:hidden">
              Node Symphony
            </span>
          </Link>
          <div className="group-data-[collapsible=icon]:hidden">
            <Button variant="ghost" size="icon" asChild>
              <SidebarTrigger>
                <PanelLeft />
              </SidebarTrigger>
            </Button>
          </div>
        </div>
      </SidebarHeader>

      <SidebarMenu className="flex-1 p-2">
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith(item.href) && (item.href === '/dashboard' ? pathname === item.href : true)}
              tooltip={{
                children: item.label,
                className: "bg-sidebar-accent text-sidebar-accent-foreground"
              }}
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </>
  );
}
