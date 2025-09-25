import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Award } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const headerImage = PlaceHolderImages.find(p => p.id === "about-header");
const teacherImage = PlaceHolderImages.find(p => p.id === "teacher-portrait");

const certifications = [
  "200-Hour Yoga Teacher Training (Yoga Alliance)",
  "300-Hour Advanced Vinyasa Training",
  "100-Hour Yin Yoga Certification",
  "Meditation and Mindfulness Facilitator Course",
];

export default function AboutPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold text-white">Minha Jornada com o Yoga</h1>
        </div>
      </section>

      <section className="container mx-auto py-16 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-4">Conectando Corpo, Mente e Espírito</h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Minha história com o Yoga começou há mais de uma década, não como uma busca por flexibilidade física, mas como um anseio por paz interior em meio a uma vida agitada. O que encontrei no tapete foi muito mais do que posturas; encontrei um refúgio, uma forma de me reconectar comigo mesma e uma filosofia de vida.
              </p>
              <p>
                Essa descoberta transformadora me inspirou a aprofundar meus estudos e, eventualmente, a compartilhar os presentes do Yoga com outras pessoas. Minha paixão é criar um espaço seguro e acolhedor onde cada aluno possa explorar seu próprio caminho, respeitando seus limites e celebrando suas conquistas.
              </p>
              <p>
                Acredito que o Yoga é uma prática para todos. Ele nos ensina a ouvir nosso corpo, a acalmar nossa mente e a viver com mais consciência e compaixão. Minhas aulas combinam o alinhamento cuidadoso, o fluxo criativo e a profundidade da respiração, sempre com o objetivo de nutrir o bem-estar integral.
              </p>
            </div>
          </div>
          <div className="flex justify-center items-start">
             {teacherImage && (
                <Image
                    src={teacherImage.imageUrl}
                    alt={teacherImage.description}
                    width={300}
                    height={300}
                    className="rounded-lg shadow-xl object-cover aspect-square"
                    data-ai-hint={teacherImage.imageHint}
                />
            )}
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Award className="text-accent-foreground" />
                        Certificações
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                    {certifications.map((cert, index) => (
                        <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-accent-foreground mt-1 mr-3 shrink-0" />
                        <span className="text-muted-foreground">{cert}</span>
                        </li>
                    ))}
                    </ul>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Minha Filosofia</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                        <strong>Acessibilidade:</strong> O Yoga é para todos os corpos, idades e níveis de experiência.
                    </p>
                    <p className="text-muted-foreground">
                        <strong>Autoconsciência:</strong> Incentivo a prática como uma forma de autoconhecimento e cuidado.
                    </p>
                     <p className="text-muted-foreground">
                        <strong>Equilíbrio:</strong> Busco o equilíbrio entre esforço e entrega, movimento e quietude.
                    </p>
                </CardContent>
            </Card>
        </div>
        
        <div className="mt-20 text-center">
            <h2 className="text-3xl font-bold mb-4">Vamos Praticar Juntos?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                Estou animada para compartilhar essa jornada com você. Explore minhas aulas e encontre a prática perfeita para o seu momento.
            </p>
            <Button asChild size="lg">
                <Link href="/classes">Ver Aulas Disponíveis</Link>
            </Button>
        </div>

      </section>
    </div>
  );
}
