'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle, Loader2 } from 'lucide-react';
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import type { YogaClass } from '@/lib/entities';
import { collection } from 'firebase/firestore';

export default function ClassesPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const yogaClassesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'teacherProfiles', user.uid, 'yogaClasses');
  }, [firestore, user]);

  const { data: classes, isLoading } = useCollection<YogaClass>(yogaClassesQuery);

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Aulas</CardTitle>
            <CardDescription>
              Gerencie suas aulas gravadas e ao vivo.
            </CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Nova Aula
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && (
            <div className="flex justify-center items-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        )}
        {!isLoading && classes && (
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Título</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Duração</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Ações</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {classes.map((cls) => (
                <TableRow key={cls.id}>
                    <TableCell className="font-medium">{cls.title}</TableCell>
                    <TableCell>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cls.price)}</TableCell>
                    <TableCell>{cls.duration} min</TableCell>
                    <TableCell>
                        <Badge variant="secondary">{cls.classType}</Badge>
                    </TableCell>
                    <TableCell>
                    <Button variant="outline" size="sm">
                        Editar
                    </Button>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        )}
         {!isLoading && (!classes || classes.length === 0) && (
            <div className="text-center py-8 text-muted-foreground">
                <p>Nenhuma aula encontrada.</p>
                <p className="text-sm">Clique em "Nova Aula" para começar.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
