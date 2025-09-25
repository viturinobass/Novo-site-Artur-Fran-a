import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Video } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        Bem-vindo(a) de volta!
      </h1>
      <p className="text-muted-foreground mb-8">
        Aqui você encontra suas aulas, recomendações e materiais exclusivos.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="w-5 h-5" />
              Minhas Aulas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Continue sua jornada de onde parou. Acesse todas as aulas que você adquiriu.
            </p>
            <Button asChild variant="outline">
              <Link href="/dashboard/classes">Acessar Minhas Aulas</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-primary/50 border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
              Recomendações com IA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Não sabe o que praticar hoje? Deixe nossa inteligência artificial sugerir a aula perfeita para você.
            </p>
            <Button asChild>
              <Link href="/dashboard/recommendations">
                Receber Recomendação
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
