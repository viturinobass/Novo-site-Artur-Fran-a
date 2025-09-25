'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import type { ContentArticle } from '@/lib/entities';
import { useFirestore, addDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';

interface ArticleFormProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  article?: ContentArticle;
}

// Hardcoded teacher ID since login is disabled
const TEACHER_ID = 'g33uCjDy1CaHqgAmmQ2T3u1LpM72';

const articleFormSchema = z.object({
  title: z.string().min(3, "O título deve ter pelo menos 3 caracteres."),
  content: z.string().min(10, "O conteúdo deve ter pelo menos 10 caracteres."),
  tags: z.string().optional().describe('Tags separadas por vírgula'),
});

type ArticleFormData = z.infer<typeof articleFormSchema>;

export function ArticleForm({ isOpen, setIsOpen, article }: ArticleFormProps) {
  const firestore = useFirestore();
  const form = useForm<ArticleFormData>({
    resolver: zodResolver(articleFormSchema),
    defaultValues: {
      title: '',
      content: '',
      tags: '',
    },
  });

  const { isSubmitting } = form.formState;

  useEffect(() => {
    if (article) {
      form.reset({
        ...article,
        tags: article.tags?.join(', ') || ''
      });
    } else {
      form.reset({
        title: '',
        content: '',
        tags: '',
      });
    }
  }, [article, form]);

  const onSubmit = (data: ArticleFormData) => {
    if (!firestore) return;

    const collectionRef = collection(firestore, 'teacherProfiles', TEACHER_ID, 'contentArticles');
    
    const processedData = {
        ...data,
        tags: data.tags ? data.tags.split(',').map(tag => tag.trim()).filter(Boolean) : [],
    };

    if (article) {
      const docRef = doc(collectionRef, article.id);
      updateDocumentNonBlocking(docRef, processedData);
    } else {
      addDocumentNonBlocking(collectionRef, {
        ...processedData,
        publicationDate: new Date().toISOString(), // Set publication date on creation
        teacherProfileId: TEACHER_ID,
      });
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[625px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <DialogHeader>
              <DialogTitle>{article ? 'Editar Artigo' : 'Criar Novo Artigo'}</DialogTitle>
              <DialogDescription>
                Preencha os detalhes do artigo abaixo. Clique em salvar quando terminar.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Título</FormLabel>
                    <FormControl>
                      <Input placeholder="Título do seu artigo" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Conteúdo</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Escreva seu artigo aqui..." {...field} rows={10} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tags"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tags</FormLabel>
                    <FormControl>
                      <Input placeholder="Yoga, Meditação, Bem-estar" {...field} />
                    </FormControl>
                     <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Salvar Artigo
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
