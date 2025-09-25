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
import { useAuth, useUser } from "@/firebase";
import {
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  Video,
  Loader2,
  FileText,
  Book,
  Home,
} from "lucide-react";
import { signOut } from "firebase/auth";
import { useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push('/login');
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
  
  // This effect handles redirection if the user is not authenticated
  useEffect(() => {
    // Only check for redirection after the initial loading is complete
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [isUserLoading, user, router]);


  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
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
                <SidebarMenuButton onClick={handleLogout} tooltip={{ children: "Sair" }}>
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
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
          <div className="hidden md:flex justify-end items-center mb-4">
             <p className="text-sm text-muted-foreground">Logado como: {user.email}</p>
          </div>
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
