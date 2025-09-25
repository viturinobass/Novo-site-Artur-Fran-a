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
import { Label } from "@/components/ui/label";
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import type { YogaClass } from '@/lib/entities';
import { useUser, useFirestore } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { addDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Loader2 } from 'lucide-react';

interface ClassFormProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  yogaClass?: YogaClass;
}

const classFormSchema = z.object({
  title: z.string().min(3, "O título deve ter pelo menos 3 caracteres."),
  description: z.string().min(10, "A descrição deve ter pelo menos 10 caracteres."),
  price: z.coerce.number().min(0, "O preço não pode ser negativo."),
  duration: z.coerce.number().int().min(1, "A duração deve ser de pelo menos 1 minuto."),
  classType: z.enum(['recorded', 'live']),
  videoUrl: z.string().url("Insira uma URL válida.").optional().or(z.literal('')),
});

type ClassFormData = z.infer<typeof classFormSchema>;

export function ClassForm({ isOpen, setIsOpen, yogaClass }: ClassFormProps) {
  const { user } = useUser();
  const firestore = useFirestore();
  const form = useForm<ClassFormData>({
    resolver: zodResolver(classFormSchema),
    defaultValues: {
      title: '',
      description: '',
      price: 0,
      duration: 60,
      classType: 'recorded',
      videoUrl: '',
    },
  });

  const { isSubmitting } = form.formState;

  useEffect(() => {
    if (yogaClass) {
      form.reset(yogaClass);
    } else {
      form.reset({
        title: '',
        description: '',
        price: 0,
        duration: 60,
        classType: 'recorded',
        videoUrl: '',
      });
    }
  }, [yogaClass, form]);

  const onSubmit = (data: ClassFormData) => {
    if (!user || !firestore) return;

    const collectionRef = collection(firestore, 'teacherProfiles', user.uid, 'yogaClasses');

    if (yogaClass) {
      // Update existing class
      const docRef = doc(collectionRef, yogaClass.id);
      updateDocumentNonBlocking(docRef, data);
    } else {
      // Create new class
      addDocumentNonBlocking(collectionRef, data);
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[525px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <DialogHeader>
              <DialogTitle>{yogaClass ? 'Editar Aula' : 'Criar Nova Aula'}</DialogTitle>
              <DialogDescription>
                Preencha os detalhes da aula abaixo. Clique em salvar quando terminar.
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
                      <Input placeholder="Ex: Vinyasa Flow para Manhãs" {...field} />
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
                      <Textarea placeholder="Descreva os objetivos e o estilo desta aula." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preço (R$)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duração (min)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="classType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Aula</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecione o tipo da aula" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="recorded">Gravada</SelectItem>
                            <SelectItem value="live">Ao Vivo</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="videoUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL do Vídeo</FormLabel>
                    <FormControl>
                      <Input placeholder="https://..." {...field} />
                    </FormControl>
                    <FormDescription>
                        Se a aula for gravada, insira a URL do vídeo (YouTube, Vimeo, etc.).
                    </FormDescription>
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
                Salvar Aula
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
