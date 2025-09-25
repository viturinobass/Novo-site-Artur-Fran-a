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
    if (isUserLoading) {
      return; // Aguarde o carregamento do estado de autenticação
    }

    if (!user) {
      router.push('/login'); // Se não houver usuário, redirecione para o login
      return;
    }

    // Se o usuário existe, mas o e-mail não foi verificado, redirecione para a página de verificação.
    // Não redirecione se já estivermos na página de verificação para evitar um loop.
    if (!user.emailVerified && pathname !== '/dashboard/verify-email') {
      router.push('/dashboard/verify-email');
    }

  }, [user, isUserLoading, router, pathname]);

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

  // Mostra um loader enquanto verifica a autenticação
  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }
  
  // Se o e-mail não foi verificado, mas o redirecionamento ainda não ocorreu, 
  // pode-se mostrar um loader ou uma mensagem simples.
  // O filho (página de verificação) será renderizado assim que o roteador redirecionar.
  if (!user.emailVerified && pathname !== '/dashboard/verify-email') {
      return (
          <div className="flex min-h-screen w-full items-center justify-center bg-background">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="ml-4">Verificando sua conta...</p>
          </div>
      );
  }

  // Permite o acesso à página de verificação mesmo se o e-mail não for verificado
  if (!user.emailVerified && pathname === '/dashboard/verify-email') {
     return <main>{children}</main>;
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
