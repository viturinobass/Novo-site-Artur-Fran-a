'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import * as LucideIcons from 'lucide-react';
import { Wind } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HomePage } from '@/lib/entities';


const heroImage = PlaceHolderImages.find(p => p.id === "hero-yoga-pose");

const Icon = ({ name, className }: { name: string; className: string }) => {
  const LucideIcon = (LucideIcons as any)[name];
  if (!LucideIcon) {
    return <Wind className={className} />; // Fallback icon
  }
  return <LucideIcon className={className} />;
};


export default function HomePageContent() {
  
  // Hardcoded data since there's no backend to edit it from
  const [homePageData, setHomePageData] = useState<HomePage | null>({
    heroTitle: "Encontre seu Equilíbrio, Respire Fundo.",
    heroSubtitle: "Transforme sua vida através da prática de Yoga. Aulas para todos os níveis, do iniciante ao avançado.",
    benefits: [
        {
            icon: "Wind",
            title: "Corpo e Mente",
            description: "Fortaleça seu corpo, acalme sua mente e encontre um novo nível de bem-estar e consciência."
        },
        {
            icon: "Heart",
            title: "Paz Interior",
            description: "Nossas práticas de meditação e respiração guiada ajudam a reduzir o estresse e a ansiedade do dia a dia."
        },
        {
            icon: "Sparkles",
            title: "Comunidade",
            description: "Junte-se a uma comunidade acolhedora de pessoas que compartilham o amor pelo Yoga e pelo autocuidado."
        }
    ],
    testimonials: [
        {
            name: "Juliana S.",
            text: "As aulas transformaram minha rotina. Encontrei uma paz e uma força que não sabia que tinha. Sou muito grata!",
            avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
        },
        {
            name: "Marcos P.",
            text: "Nunca pensei que Yoga fosse para mim, mas a didática e a paciência da professora me conquistaram. Recomendo!",
            avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e"
        },
        {
            name: "Ana L.",
            text: "O ambiente é incrível e as práticas são revigorantes. É o melhor investimento que fiz para minha saúde mental e física.",
            avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f"
        }
    ]
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
        setIsLoading(false);
    }, 500)
  }, [])


  if (isLoading) {
    return (
      <div className="w-full flex justify-center items-center h-[70vh]">
        <Loader2 className="h-16 w-16 animate-spin" />
      </div>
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
            {homePageData?.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl font-body">
            {homePageData?.heroSubtitle}
          </p>
          <Button asChild size="lg" className="mt-8 transition-transform duration-300 hover:scale-105">
            <Link href="/classes">Comece Agora <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      {homePageData?.benefits && homePageData.benefits.length > 0 && (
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
       {homePageData?.testimonials && homePageData.testimonials.length > 0 && (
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

    
