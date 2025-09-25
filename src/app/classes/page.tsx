import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const headerImage = PlaceHolderImages.find(p => p.id === "classes-header");

const all_classes = [
  {
    id: 1,
    title: "Yoga para Iniciantes",
    description: "Uma introdução gentil à prática de Yoga, focada em posturas fundamentais, alinhamento e técnicas de respiração para construir uma base sólida.",
    price: "R$ 49,90",
    image: PlaceHolderImages.find(p => p.id === "class-beginners"),
    tags: ["Iniciante", "Hatha", "60 min"],
  },
  {
    id: 2,
    title: "Vinyasa Flow Energizante",
    description: "Uma aula dinâmica que sincroniza movimento e respiração para um fluxo contínuo de posturas. Ideal para quem busca energia e movimento.",
    price: "R$ 59,90",
    image: PlaceHolderImages.find(p => p.id === "class-vinyasa"),
    tags: ["Intermediário", "Vinyasa", "75 min"],
  },
  {
    id: 3,
    title: "Meditação e Mindfulness",
    description: "Aprenda técnicas de meditação para acalmar a mente, reduzir o estresse e cultivar a presença no momento presente. Inclui meditações guiadas.",
    price: "R$ 39,90",
    image: PlaceHolderImages.find(p => p.id === "class-meditation"),
    tags: ["Todos os Níveis", "Meditação", "30 min"],
  },
  {
    id: 4,
    title: "Restaurativo e Yin Yoga",
    description: "Uma prática lenta e profunda com posturas mantidas por mais tempo para relaxar o corpo, acalmar o sistema nervoso e liberar tensões.",
    price: "R$ 59,90",
    image: PlaceHolderImages.find(p => p.id === "gallery-1"),
    tags: ["Todos os Níveis", "Yin", "60 min"],
  },
  {
    id: 5,
    title: "Yoga para Flexibilidade",
    description: "Sequências focadas em aumentar a flexibilidade de forma segura e consciente, trabalhando as principais cadeias musculares.",
    price: "R$ 49,90",
    image: PlaceHolderImages.find(p => p.id === "gallery-2"),
    tags: ["Iniciante", "Flexibilidade", "45 min"],
  },
  {
    id: 6,
    title: "Power Yoga Desafiador",
    description: "Uma aula intensa e vigorosa para praticantes que desejam aprofundar sua prática, trabalhando força, resistência e equilíbrio.",
    price: "R$ 69,90",
    image: PlaceHolderImages.find(p => p.id === "gallery-4"),
    tags: ["Avançado", "Power Yoga", "75 min"],
  },
];


export default function ClassesPage() {
  return (
    <div className="bg-background">
      <section className="relative h-64 w-full">
        {headerImage && (
          <Image
            src={headerImage.imageUrl}
            alt={headerImage.description}
            fill
            className="object-cover"
            data-ai-hint={headerImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative flex h-full items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Catálogo de Aulas</h1>
        </div>
      </section>

      <section className="container mx-auto py-16 px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Encontre sua Prática Ideal</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
                Navegue por nossas aulas gravadas e encontre a que mais se alinha com seus objetivos e seu momento atual.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {all_classes.map((cls) => (
              <Card key={cls.id} className="text-left overflow-hidden flex flex-col">
                {cls.image && (
                  <div className='relative w-full h-48'>
                    <Image
                        src={cls.image.imageUrl}
                        alt={cls.image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={cls.image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex gap-2 mb-2">
                    {cls.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                  </div>
                  <CardTitle>{cls.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm">{cls.description}</p>
                </CardContent>
                <CardFooter className="flex justify-between items-center mt-4">
                  <span className="font-bold text-xl text-primary-foreground">{cls.price}</span>
                  <Button asChild>
                    <Link href="#">Comprar Aula</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
        </div>
      </section>
    </div>
  );
}
