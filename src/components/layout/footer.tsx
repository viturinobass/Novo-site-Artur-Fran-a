import Link from 'next/link';
import { Logo } from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  const navLinks = [
    { href: '/', label: 'Início' },
    { href: '/about', label: 'Sobre' },
    { href: '/classes', label: 'Aulas' },
    { href: '/contact', label: 'Contato' },
  ];

  const socialLinks = [
    { href: '#', icon: Twitter, label: 'Twitter' },
    { href: '#', icon: Instagram, label: 'Instagram' },
    { href: '#', icon: Github, label: 'Github' },
  ];

  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              Cultivando calma, equilíbrio e bem-estar através da prática de Yoga.
            </p>
          </div>
          <div className="md:justify-self-center">
            <h3 className="font-headline text-lg font-semibold">Navegue</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:justify-self-end">
             <h3 className="font-headline text-lg font-semibold">Conecte-se</h3>
             <div className="flex items-center space-x-2 mt-4">
                {socialLinks.map((social) => (
                  <Button key={social.label} variant="ghost" size="icon" asChild>
                    <a href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer">
                      <social.icon className="h-5 w-5" />
                    </a>
                  </Button>
                ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Zenith Yoga. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">
            Design por <a href="#" className="hover:text-foreground transition-colors">Firebase Studio</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
