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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import type { PortfolioItem } from '@/lib/entities';
import { useFirestore, addDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';

interface PortfolioFormProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  portfolioItem?: PortfolioItem;
}

// Hardcoded teacher ID since login is disabled
const TEACHER_ID = 'g33uCjDy1CaHqgAmmQ2T3u1LpM72';


const portfolioFormSchema = z.object({
  title: z.string().min(3, "O título deve ter pelo menos 3 caracteres."),
  description: z.string().optional(),
  mediaUrl: z.string().url("Insira uma URL de mídia válida."),
  mediaType: z.enum(['image', 'video']),
});

type PortfolioFormData = z.infer<typeof portfolioFormSchema>;

export function PortfolioForm({ isOpen, setIsOpen, portfolioItem }: PortfolioFormProps) {
  const firestore = useFirestore();
  const form = useForm<PortfolioFormData>({
    resolver: zodResolver(portfolioFormSchema),
    defaultValues: {
      title: '',
      description: '',
      mediaUrl: '',
      mediaType: 'image',
    },
  });

  const { isSubmitting } = form.formState;

  useEffect(() => {
    if (portfolioItem) {
      form.reset(portfolioItem);
    } else {
      form.reset({
        title: '',
        description: '',
        mediaUrl: '',
        mediaType: 'image',
      });
    }
  }, [portfolioItem, form]);

  const onSubmit = (data: PortfolioFormData) => {
    if (!firestore) return;

    const collectionRef = collection(firestore, 'teacherProfiles', TEACHER_ID, 'portfolioItems');

    if (portfolioItem) {
      const docRef = doc(collectionRef, portfolioItem.id);
      updateDocumentNonBlocking(docRef, data);
    } else {
      addDocumentNonBlocking(collectionRef, { ...data, teacherProfileId: TEACHER_ID });
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[525px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <DialogHeader>
              <DialogTitle>{portfolioItem ? 'Editar Item' : 'Adicionar Item ao Portfólio'}</DialogTitle>
              <DialogDescription>
                Preencha os detalhes da mídia. Clique em salvar quando terminar.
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
                      <Input placeholder="Ex: Postura do Guerreiro II" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="mediaUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL da Mídia</FormLabel>
                    <FormControl>
                      <Input placeholder="https://exemplo.com/imagem.jpg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Descreva esta mídia (opcional)." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mediaType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Mídia</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecione o tipo da mídia" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="image">Imagem</SelectItem>
                            <SelectItem value="video">Vídeo</SelectItem>
                        </SelectContent>
                    </Select>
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
                Salvar Item
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
