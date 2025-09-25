'use client';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
  Loader2,
} from "lucide-react";
import { useUser, useAuth } from "@/firebase";
import { useEffect } from "react";
import { signOut } from "firebase/auth";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    // If auth state is done loading and there's no user, redirect to login
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const handleSignOut = () => {
    if (auth) {
      signOut(auth).then(() => {
        router.push('/login');
      });
    }
  };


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

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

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
                <SidebarMenuButton tooltip={{ children: "Sair" }} onClick={handleSignOut}>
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
