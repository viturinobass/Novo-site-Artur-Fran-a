
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, Heart, Video, Wind } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import HomePageContent from './home-page-content';
import { useUser } from '@/firebase';

const heroImage = PlaceHolderImages.find(p => p.id === "hero-yoga-pose");
const aboutImage = PlaceHolderImages.find(p => p.id === "teacher-portrait");

const classes = [
  {
    id: 1,
    title: "Yoga para Iniciantes",
    description: "Uma introdução gentil à prática de Yoga, focada em posturas fundamentais e respiração.",
    price: "R$ 49,90",
    image: PlaceHolderImages.find(p => p.id === "class-beginners"),
    tags: ["Iniciante", "Hatha"],
  },
  {
    id: 2,
    title: "Vinyasa Flow Energizante",
    description: "Uma aula dinâmica que sincroniza movimento e respiração para um fluxo contínuo de posturas.",
    price: "R$ 59,90",
    image: PlaceHolderImages.find(p => p.id === "class-vinyasa"),
    tags: ["Intermediário", "Vinyasa"],
  },
  {
    id: 3,
    title: "Meditação e Mindfulness",
    description: "Aprenda técnicas de meditação para acalmar a mente, reduzir o estresse e cultivar a presença.",
    price: "R$ 39,90",
    image: PlaceHolderImages.find(p => p.id === "class-meditation"),
    tags: ["Todos os Níveis", "Meditação"],
  },
];

const DEFAULT_TEACHER_ID = "g33uCjDy1CaHqgAmmQ2T3u1LpM72";

export default function Home() {
  const { user } = useUser();

  // Use the logged-in user's ID if they are a teacher, otherwise use the default.
  // This allows teachers to see their own content on the homepage while logged in.
  // In a real multi-tenant app, the ID would come from the domain.
  const teacherId = user?.uid || DEFAULT_TEACHER_ID;

  return (
    <div className="flex flex-col items-center">
      <HomePageContent teacherId={teacherId} />

      {/* About Section */}
      <section id="sobre" className="w-full py-16 lg:py-24">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-4">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Sobre a Professora</h2>
            <p className="mb-4 text-lg text-muted-foreground">
              Com mais de 10 anos de jornada no Yoga, minha missão é guiar você em uma jornada de autoconhecimento e bem-estar. Minha abordagem integra a sabedoria ancestral do Yoga com uma visão moderna e acessível.
            </p>
            <p className="mb-6 text-muted-foreground">
              Acredito que o Yoga é uma ferramenta poderosa para todos, independentemente da idade ou flexibilidade. Vamos praticar juntos?
            </p>
            <Button asChild variant="outline">
              <Link href="/about">Conheça Minha Trajetória <ArrowRight className="ml-2 h-4 w-4" /></Link>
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore Nossas Aulas</h2>
          <p className="max-w-3xl mx-auto mb-12 text-lg text-muted-foreground">
            Oferecemos uma variedade de aulas para todos os níveis, desde iniciantes curiosos até praticantes avançados.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classes.map((cls) => (
              <Card key={cls.id} className="text-left overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                {cls.image && (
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pronto para começar sua jornada?</h2>
          <p className="max-w-2xl mx-auto mb-8 text-lg">
            Junte-se à nossa comunidade e descubra os benefícios transformadores do Yoga.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90">
                <Link href="/signup">Inscreva-se Agora</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-background text-background hover:bg-background/10 hover:text-background">
                <Link href="/contact">Entre em Contato</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
