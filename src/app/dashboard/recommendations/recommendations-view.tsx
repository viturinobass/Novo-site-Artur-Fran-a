'use client';

import { useFormState, useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { getRecommendations, type FormState } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Sparkles, Terminal } from 'lucide-react';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Gerando...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Gerar Recomendações
        </>
      )}
    </Button>
  );
}

export default function RecommendationsView() {
  const initialState: FormState = {
    message: '',
  };
  const [state, formAction] = useFormState(getRecommendations, initialState);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle>Encontre sua próxima aula</CardTitle>
          <CardDescription>
            Nos diga o que você procura para uma recomendação personalizada.
          </CardDescription>
        </CardHeader>
        <form action={formAction}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="interests">
                Quais são seus interesses atuais no Yoga?
              </Label>
              <Textarea
                id="interests"
                name="interests"
                placeholder="Ex: 'Busco aulas para relaxar e aliviar a ansiedade, com foco em meditação' ou 'Quero fortalecer meu corpo e melhorar o equilíbrio.'"
                required
              />
              {state.fields?.interests && (
                <p className="text-sm text-destructive">{state.fields.interests}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="pastActivity">
                O que você praticou recentemente?
              </Label>
              <Textarea
                id="pastActivity"
                name="pastActivity"
                placeholder="Ex: 'Fiz aulas de Vinyasa Flow e algumas práticas de Hatha.' ou 'Sou iniciante e só fiz algumas aulas introdutórias.'"
                required
              />
              {state.fields?.pastActivity && (
                <p className="text-sm text-destructive">{state.fields.pastActivity}</p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      <div className="space-y-4">
        {state.message && !state.recommendations && (
           <Alert variant={state.issues ? 'destructive' : 'default'}>
            <Terminal className="h-4 w-4" />
            <AlertTitle>{state.issues ? 'Erro de Validação' : 'Notificação'}</AlertTitle>
            <AlertDescription>
                {state.message}
                {state.issues && (
                    <ul className="list-disc pl-5 mt-2">
                        {state.issues.map((issue, i) => <li key={i}>{issue}</li>)}
                    </ul>
                )}
            </AlertDescription>
          </Alert>
        )}

        {state.recommendations?.map((rec) => (
          <Card key={rec.classId}>
            <CardHeader>
              <CardTitle>{rec.title}</CardTitle>
              <CardDescription>{rec.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground italic">
                    <strong>Motivo da recomendação:</strong> {rec.reason}
                </p>
            </CardContent>
            <CardFooter>
              <Button asChild>
                <Link href={rec.url}>Ver Aula</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
