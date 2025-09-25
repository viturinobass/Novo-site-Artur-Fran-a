import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, Heart, Video, Wind } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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

const testimonials = [
  {
    name: "Juliana S.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    text: "As aulas transformaram minha rotina. Encontrei um equilíbrio que não sabia ser possível. A didática é incrível e a energia contagiante.",
  },
  {
    name: "Marcos P.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e",
    text: "Excelente! As práticas me ajudaram a ter mais foco e a lidar com a ansiedade do dia a dia. Recomendo para todos.",
  },
  {
    name: "Carla M.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f",
    text: "Nunca pensei que conseguiria praticar Yoga em casa, mas as aulas online são tão boas quanto as presenciais. Me sinto acompanhada e motivada.",
  },
]

export default function Home() {
  return (
    <div className="flex flex-col items-center">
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
            Encontre seu Equilíbrio, Respire Fundo.
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl font-body">
            Transforme sua vida através da prática de Yoga. Aulas que nutrem o corpo, acalmam a mente e elevam a alma.
          </p>
          <Button asChild size="lg" className="mt-8 transition-transform duration-300 hover:scale-105">
            <Link href="/classes">Comece Agora <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="w-full py-16 lg:py-24 bg-card">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center px-4">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary mb-4">
                <Wind className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Corpo e Mente</h3>
              <p className="text-muted-foreground">Fortaleça seu corpo, ganhe flexibilidade e encontre a paz interior que você busca.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary mb-4">
                <Video className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Aulas Flexíveis</h3>
              <p className="text-muted-foreground">Pratique onde e quando quiser com nosso acervo de aulas gravadas e ao vivo.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary mb-4">
                <Heart className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Bem-Estar</h3>
              <p className="text-muted-foreground">Reduza o estresse, melhore seu sono e cultive uma vida com mais alegria e presença.</p>
            </div>
        </div>
      </section>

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

      {/* Testimonials Section */}
      <section id="depoimentos" className="w-full py-16 lg:py-24">
        <div className="container mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">O que os alunos dizem</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="flex flex-col justify-center items-center p-6 text-center bg-card">
                <Avatar className="w-20 h-20 mb-4">
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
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
