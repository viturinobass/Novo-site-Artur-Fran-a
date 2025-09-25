'use client';

import { useState } from 'react';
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
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle, Loader2, MoreHorizontal, Trash2, Edit } from 'lucide-react';
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import type { ContentArticle } from '@/lib/entities';
import { collection, doc } from 'firebase/firestore';
import { format } from 'date-fns';
import { ArticleForm } from './article-form';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function ArticlesPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const [isFormOpen, setFormOpen] = useState(false);
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<ContentArticle | undefined>(undefined);
  const [articleToDelete, setArticleToDelete] = useState<ContentArticle | null>(null);

  const articlesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'teacherProfiles', user.uid, 'contentArticles');
  }, [firestore, user]);

  const { data: articles, isLoading } = useCollection<ContentArticle>(articlesQuery);

  const handleEdit = (article: ContentArticle) => {
    setSelectedArticle(article);
    setFormOpen(true);
  };
  
  const handleCreate = () => {
    setSelectedArticle(undefined);
    setFormOpen(true);
  };
  
  const handleDeleteRequest = (article: ContentArticle) => {
    setArticleToDelete(article);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (articleToDelete && user && firestore) {
      const docRef = doc(firestore, 'teacherProfiles', user.uid, 'contentArticles', articleToDelete.id);
      deleteDocumentNonBlocking(docRef);
    }
    setDeleteDialogOpen(false);
    setArticleToDelete(null);
  };

  return (
    <>
      <ArticleForm 
        isOpen={isFormOpen}
        setIsOpen={setFormOpen}
        article={selectedArticle}
      />
       <AlertDialog open={isDeleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. Isso irá deletar permanentemente o artigo
              "{articleToDelete?.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Deletar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Artigos</CardTitle>
              <CardDescription>
                Crie e gerencie os artigos do seu blog.
              </CardDescription>
            </div>
            <Button onClick={handleCreate}>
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
                  <TableHead>Tags</TableHead>
                  <TableHead>Criado em</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {articles.map((article) => (
                  <TableRow key={article.id}>
                      <TableCell className="font-medium">{article.title}</TableCell>
                      <TableCell>
                          <div className="flex gap-1">
                          {article.tags?.map(tag => <Badge key={tag} variant={'secondary'}>{tag}</Badge>)}
                          </div>
                      </TableCell>
                      <TableCell>{format(new Date(article.publicationDate), 'dd/MM/yyyy')}</TableCell>
                      <TableCell className="text-right">
                         <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Abrir menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleEdit(article)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Editar
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteRequest(article)}>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Remover
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                         </DropdownMenu>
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
    </>
  );
}
