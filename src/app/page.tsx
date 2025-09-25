'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import HomePageContent from './home-page-content';
import content from '@/content/home.json';

const aboutImage = PlaceHolderImages.find(p => p.id === "teacher-portrait");
const classes = content.featuredClasses.map(cls => ({
  ...cls,
  image: PlaceHolderImages.find(p => p.id === cls.imageId)
}));

export default function Home() {

  return (
    <div className="flex flex-col items-center">
      <HomePageContent />

      {/* About Section */}
      <section id="sobre" className="w-full py-16 lg:py-24">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-4">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{content.about.title}</h2>
            <p className="mb-4 text-lg text-muted-foreground">
              {content.about.description}
            </p>
            <p className="mb-6 text-muted-foreground">
              {content.about.closing}
            </p>
            <Button asChild variant="outline">
              <Link href="/about">{content.about.cta} <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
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

      {/* Classes Section */}
      <section id="aulas" className="w-full py-16 lg:py-24 bg-card">
        <div className="container mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{content.classes.title}</h2>
          <p className="max-w-3xl mx-auto mb-12 text-lg text-muted-foreground">
            {content.classes.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classes.map((cls) => (
              <Card key={cls.id} className="text-left overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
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
                <CardContent>
                  <p className="text-muted-foreground">{cls.description}</p>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                  <span className="font-bold text-lg text-primary-foreground">{cls.price}</span>
                  <Button asChild>
                    <Link href="/classes">Ver Detalhes</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <Button asChild size="lg" variant="outline" className="mt-12">
            <Link href="/classes">Ver todas as aulas</Link>
          </Button>
        </div>
      </section>
      
      {/* CTA Section */}
      <section id="contato" className="w-full py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{content.cta.title}</h2>
          <p className="max-w-2xl mx-auto mb-8 text-lg">
            {content.cta.description}
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg" variant="outline" className="border-background text-background hover:bg-background/10 hover:text-background">
                <Link href="/contact">Entre em Contato</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
