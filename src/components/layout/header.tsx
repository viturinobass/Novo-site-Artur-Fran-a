'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '@/components/icons/logo';
import { Edit, Menu, X } from 'lucide-react';
import { useUser } from '@/firebase';
import { useEditMode } from '@/context/EditModeProvider';

export function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useUser();
  const { isEditing, toggleEditMode } = useEditMode();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const navLinks = [
    { href: '/', label: 'Início' },
    { href: '/about', label: 'Sobre' },
    { href: '/classes', label: 'Aulas' },
    { href: '/#depoimentos', label: 'Depoimentos' },
    { href: '/contact', label: 'Contato' },
  ];

  const NavLink = ({ href, label }: { href: string; label: string }) => {
    const isActive = pathname === href;
    return (
      <Link
        href={href}
        onClick={() => setMenuOpen(false)}
        className={cn(
          "transition-colors hover:text-primary-foreground text-sm font-medium",
          isActive ? "text-primary-foreground" : "text-muted-foreground"
        )}
      >
        {label}
      </Link>
    );
  };
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6">
            <Logo />
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
            <Link href="/" className="mb-8" onClick={() => setMenuOpen(false)}>
              <Logo />
            </Link>
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <NavLink key={link.href} {...link} />
              ))}
            </div>
          </SheetContent>
        </Sheet>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="flex-1 md:flex-grow-0 md:hidden">
             <Link href="/">
                <Logo />
            </Link>
          </div>
          <div className="flex items-center gap-2">
            {isClient && user && (
              pathname.startsWith('/dashboard') ? (
                 <Button asChild size="sm" variant="outline">
                  <Link href="/">Ver Site</Link>
                 </Button>
              ) : (
                <Button asChild size="sm">
                  <Link href="/dashboard">Painel</Link>
                </Button>
              )
            )}
            {isClient && user && !pathname.startsWith('/dashboard') && (
               <Button variant={isEditing ? 'default' : 'outline'} size="sm" onClick={toggleEditMode}>
                {isEditing ? <X className="mr-2 h-4 w-4" /> : <Edit className="mr-2 h-4 w-4" />}
                {isEditing ? 'Sair da Edição' : 'Editar Site'}
              </Button>
            )}
            {isClient && !user && (
              <Button asChild size="sm" variant="ghost">
                <Link href="/login">
                  Área do Professor
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
