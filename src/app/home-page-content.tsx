
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Sparkles, Wind } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getHomePageContent } from '@/ai/flows/content-editor-flow';
import { HomePage } from '@/lib/entities';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

const heroImage = PlaceHolderImages.find(p => p.id === "hero-yoga-pose");
const aboutImage = PlaceHolderImages.find(p => p.id === "teacher-portrait");

const benefitIcons: { [key: string]: React.ElementType } = {
  'Vida e amor': Wind,
  'Paz Interior': Heart,
  'Comunidade': Sparkles,
};


export default function HomePageContent() {
  const [homePageData, setHomePageData] = useState<HomePage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const content = await getHomePageContent();
        setHomePageData(content);
      } catch (error) {
        console.error("Failed to fetch home page content:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchContent();
  }, []);

  if (isLoading) {
    return (
      <>
        {/* Hero Skeleton */}
        <section className="w-full relative h-[70vh] md:h-[90vh]">
          <Skeleton className="w-full h-full" />
        </section>
        {/* Benefits Skeleton */}
        <section className="w-full py-16 lg:py-24 bg-card">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center px-4">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="flex flex-col items-center">
                <Skeleton className="h-16 w-16 rounded-full mb-4" />
                <Skeleton className="h-8 w-32 mb-2" />
                <Skeleton className="h-6 w-48" />
              </div>
            ))}
          </div>
        </section>
      </>
    );
  }

  if (!homePageData) return null;

  const classes = homePageData.featuredClasses?.map(cls => ({
    ...cls,
    image: PlaceHolderImages.find(p => p.id === cls.imageId)
  })) || [];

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
        <div className="relative h-full flex flex-col items-center justify-center text-center text-white p-4 animate-fade-in-up">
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
            {homePageData.benefits.map((benefit, index) => {
                const Icon = benefitIcons[benefit.title] || Wind;
                return (
                    <div key={index} className="flex flex-col items-center animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary mb-4">
                            <Icon className="h-8 w-8 text-primary-foreground" />
                        </div>
                        <h3 className="text-2xl font-semibold mb-2">{benefit.title}</h3>
                        <p className="text-muted-foreground">{benefit.description}</p>
                    </div>
                )
            })}
          </div>
        </section>
      )}

      {/* About Section */}
      {homePageData.about && (
        <section id="sobre" className="w-full py-16 lg:py-24 overflow-hidden">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-4">
            <div className="order-2 md:order-1 animate-fade-in-up">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{homePageData.about.title}</h2>
                <p className="mb-4 text-lg text-muted-foreground">
                {homePageData.about.description}
                </p>
                <p className="mb-6 text-muted-foreground">
                {homePageData.about.closing}
                </p>
                <Button asChild variant="outline">
                <Link href="/about">{homePageData.about.cta} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </div>
            <div className="order-1 md:order-2 flex justify-center animate-fade-in-up" style={{ animationDelay: '150ms' }}>
                {aboutImage && (
                <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    width={400}
                    height={400}
                    className="rounded-full aspect-square object-cover shadow-lg"
                    data-ai-hint={aboutImage.imageHint}
                />
                )}
            </div>
            </div>
        </section>
      )}

       {/* Featured Classes Section */}
       {classes.length > 0 && homePageData.classes && (
          <section id="aulas" className="w-full py-16 lg:py-24 bg-card overflow-hidden">
            <div className="container mx-auto text-center px-4">
              <div className="animate-fade-in-up">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">{homePageData.classes.title}</h2>
                  <p className="max-w-3xl mx-auto mb-12 text-lg text-muted-foreground">
                    {homePageData.classes.description}
                  </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {classes.map((cls, index) => (
                  <div key={cls.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                    <Card className="text-left overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl h-full flex flex-col">
                        {cls.image && cls.image.imageUrl && (
                        <Image
                            src={cls.image.imageUrl}
                            alt={cls.image.description}
                            width={600}
                            height={400}
                            className="w-full h-48 object-cover"
                            data-ai-hint={cls.image.imageHint}
                        />
                        )}
                        <CardHeader>
                        <CardTitle>{cls.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                        <p className="text-muted-foreground">{cls.description}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center mt-auto">
                        <span className="font-bold text-lg text-primary-foreground">{cls.price}</span>
                        <Button asChild>
                            <Link href="/classes">Ver Detalhes</Link>
                        </Button>
                        </CardFooter>
                    </Card>
                  </div>
                ))}
              </div>
              <Button asChild size="lg" variant="outline" className="mt-12 animate-fade-in-up" style={{ animationDelay: `${classes.length * 150}ms`}}>
                <Link href="/classes">Ver todas as aulas</Link>
              </Button>
            </div>
          </section>
       )}

       {/* Testimonials Section */}
       {homePageData.testimonials && homePageData.testimonials.length > 0 && (
         <section id="depoimentos" className="w-full py-16 lg-py-24 overflow-hidden">
            <div className="container mx-auto text-center px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 animate-fade-in-up">O que os alunos dizem</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {homePageData.testimonials.map((testimonial, index) => (
                    <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                        <Card className="flex flex-col justify-center items-center p-6 text-center bg-card h-full">
                            <Avatar className="w-20 h-20 mb-4">
                                {testimonial.avatar && <AvatarImage src={testimonial.avatar} alt={testimonial.name} />}
                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <CardContent className="flex-grow">
                            <blockquote className="italic text-muted-foreground">"{testimonial.text}"</blockquote>
                            </CardContent>
                            <CardFooter>
                            <p className="font-bold text-primary-foreground">{testimonial.name}</p>
                            </CardFooter>
                        </Card>
                    </div>
                ))}
            </div>
            </div>
      </section>
       )}

       {/* CTA Section */}
      {homePageData.cta && (
          <section id="contato" className="w-full py-16 lg:py-24 bg-primary text-primary-foreground">
            <div className="container mx-auto text-center px-4 animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{homePageData.cta.title}</h2>
              <p className="max-w-2xl mx-auto mb-8 text-lg">
                {homePageData.cta.description}
              </p>
              <div className="flex justify-center gap-4">
                <Button asChild size="lg" variant="outline" className="border-background text-background hover:bg-background/10 hover:text-background">
                    <Link href="/contact">Entre em Contato</Link>
                </Button>
              </div>
            </div>
          </section>
      )}
    </>
  );
}
