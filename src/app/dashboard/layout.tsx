'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/icons/logo";
import {
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  Video,
  FileText,
  Book,
  Home,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const menuItems = [
    {
      href: "/dashboard",
      label: "Painel",
      icon: LayoutDashboard,
    },
    {
      href: "/dashboard/home-page",
      label: "Página Inicial",
      icon: Home,
    },
    {
      href: "/dashboard/classes",
      label: "Aulas",
      icon: Video,
    },
    {
      href: "/dashboard/articles",
      label: "Artigos",
      icon: FileText,
    },
    {
      href: "/dashboard/portfolio",
      label: "Portfólio",
      icon: Book,
    },
    {
      href: "/dashboard/recommendations",
      label: "Recomendações IA",
      icon: Sparkles,
    },
    {
      href: "/dashboard/settings",
      label: "Configurações",
      icon: Settings,
    },
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
                    tooltip={{ children: item.label }}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={{ children: "Sair" }}>
                  <LogOut />
                  <span>Sair</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          <div className="md:hidden mb-4 flex justify-between items-center">
            <SidebarTrigger/>
          </div>
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
