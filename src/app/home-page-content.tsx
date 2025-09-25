'use client';

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { HomePage } from '@/lib/entities';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Video, Wind, Loader2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import * as LucideIcons from 'lucide-react';

const heroImage = PlaceHolderImages.find(p => p.id === "hero-yoga-pose");

const Icon = ({ name, className }: { name: string; className: string }) => {
  const LucideIcon = (LucideIcons as any)[name];
  if (!LucideIcon) {
    return <Wind className={className} />; // Fallback icon
  }
  return <LucideIcon className={className} />;
};


export default function HomePageContent({ teacherId }: { teacherId: string }) {
  const firestore = useFirestore();

  const homePageDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'teacherProfiles', teacherId, 'pages', 'home');
  }, [firestore, teacherId]);

  const { data: homePageData, isLoading } = useDoc<HomePage>(homePageDocRef);

  if (isLoading) {
    return (
      <div className="w-full flex justify-center items-center h-[70vh]">
        <Loader2 className="h-16 w-16 animate-spin" />
      </div>
    );
  }

  if (!homePageData) {
    return (
        <section className="w-full relative h-[70vh] md:h-[90vh]">
            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                <div className="text-center p-4">
                    <h2 className="text-2xl font-bold text-gray-700">Bem-vindo(a)!</h2>
                    <p className="text-muted-foreground mt-2">O conteúdo desta página ainda não foi configurado.</p>
                    <p className="text-muted-foreground text-sm">Acesse o painel de controle para começar a editar.</p>
                    <Button asChild className="mt-4">
                        <Link href="/dashboard">
                            Ir para o Painel
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="w-full relative h-[70vh] md:h-[90vh]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover object-center"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative h-full flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline leading-tight tracking-tight">
            {homePageData.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl font-body">
            {homePageData.heroSubtitle}
          </p>
          <Button asChild size="lg" className="mt-8 transition-transform duration-300 hover:scale-105">
            <Link href="/classes">Comece Agora <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      {homePageData.benefits && homePageData.benefits.length > 0 && (
        <section className="w-full py-16 lg:py-24 bg-card">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center px-4">
            {homePageData.benefits.map((benefit, index) => (
                <div key={index} className="flex flex-col items-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary mb-4">
                    <Icon name={benefit.icon} className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
                </div>
            ))}
          </div>
        </section>
      )}

       {/* Testimonials Section */}
       {homePageData.testimonials && homePageData.testimonials.length > 0 && (
         <section id="depoimentos" className="w-full py-16 lg:py-24">
            <div className="container mx-auto text-center px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">O que os alunos dizem</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {homePageData.testimonials.map((testimonial, index) => (
                <Card key={index} className="flex flex-col justify-center items-center p-6 text-center bg-card">
                    <Avatar className="w-20 h-20 mb-4">
                        {testimonial.avatar && <AvatarImage src={testimonial.avatar} alt={testimonial.name} />}
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <CardContent>
                    <blockquote className="italic text-muted-foreground">"{testimonial.text}"</blockquote>
                    </CardContent>
                    <CardFooter>
                    <p className="font-bold text-primary-foreground">{testimonial.name}</p>
                    </CardFooter>
                </Card>
                ))}
            </div>
            </div>
      </section>
       )}
    </>
  );
}