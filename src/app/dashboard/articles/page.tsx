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
import type { ContentArticle } from '@/lib/entities';
import { collection } from 'firebase/firestore';
import { format } from 'date-fns';

export default function ArticlesPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const articlesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'teacherProfiles', user.uid, 'contentArticles');
  }, [firestore, user]);

  const { data: articles, isLoading } = useCollection<ContentArticle>(articlesQuery);

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Artigos</CardTitle>
            <CardDescription>
              Crie e gerencie os artigos do seu blog.
            </CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Novo Artigo
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && (
            <div className="flex justify-center items-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        )}
        {!isLoading && articles && (
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Título</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Criado em</TableHead>
                <TableHead>Ações</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {articles.map((article) => (
                <TableRow key={article.id}>
                    <TableCell className="font-medium">{article.title}</TableCell>
                    <TableCell>
                    {/*  This assumes you have a status field, which is not in the entity. 
                        Let's pretend for now. We can add it later. */}
                    <Badge variant={'secondary'}>
                        Rascunho
                    </Badge>
                    </TableCell>
                    <TableCell>{format(new Date(article.publicationDate), 'dd/MM/yyyy')}</TableCell>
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
        {!isLoading && (!articles || articles.length === 0) && (
            <div className="text-center py-8 text-muted-foreground">
                <p>Nenhum artigo encontrado.</p>
                <p className="text-sm">Clique em "Novo Artigo" para começar a escrever.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
