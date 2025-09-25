'use client';

import { useEffect } from 'react';
import { useForm, useFieldArray, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { setDoc } from 'firebase/firestore';
import { Loader2, Trash2, PlusCircle } from 'lucide-react';
import type { HomePage } from '@/lib/entities';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const benefitSchema = z.object({
  icon: z.string().min(1, "Ícone é obrigatório."),
  title: z.string().min(1, "Título é obrigatório."),
  description: z.string().min(1, "Descrição é obrigatória."),
});

const testimonialSchema = z.object({
  avatar: z.string().url("URL do avatar inválida.").optional().or(z.literal('')),
  name: z.string().min(1, "Nome é obrigatório."),
  text: z.string().min(1, "Texto é obrigatório."),
});

const homePageFormSchema = z.object({
  heroTitle: z.string().min(5, "O título principal deve ter pelo menos 5 caracteres."),
  heroSubtitle: z.string().min(10, "O subtítulo deve ter pelo menos 10 caracteres."),
  benefits: z.array(benefitSchema).optional(),
  testimonials: z.array(testimonialSchema).optional(),
});

type HomePageFormData = z.infer<typeof homePageFormSchema>;

export default function HomePageEditor() {
  const firestore = useFirestore();
  const { toast } = useToast();

  const homePageDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'publicContent', 'homePage');
  }, [firestore]);

  const { data: homePageData, isLoading: isLoadingData } = useDoc<HomePage>(homePageDocRef);

  const form = useForm<HomePageFormData>({
    resolver: zodResolver(homePageFormSchema),
    defaultValues: {
      heroTitle: '',
      heroSubtitle: '',
      benefits: [],
      testimonials: [],
    },
  });

  const { fields: benefitFields, append: appendBenefit, remove: removeBenefit } = useFieldArray({
    control: form.control,
    name: "benefits",
  });

  const { fields: testimonialFields, append: appendTestimonial, remove: removeTestimonial } = useFieldArray({
    control: form.control,
    name: "testimonials",
  });

  useEffect(() => {
    if (homePageData) {
      form.reset({
        ...homePageData,
        benefits: homePageData.benefits || [],
        testimonials: homePageData.testimonials || [],
      });
    }
  }, [homePageData, form]);

  const onSubmit: SubmitHandler<HomePageFormData> = async (data) => {
    if (!homePageDocRef) return;
    try {
      await setDoc(homePageDocRef, data, { merge: true });
      toast({
        title: "Sucesso!",
        description: "A página inicial foi atualizada.",
      });
    } catch (error) {
      console.error("Failed to update home page:", error);
      const permissionError = new FirestorePermissionError({
          path: homePageDocRef.path,
          operation: 'write',
          requestResourceData: data,
        });

      errorEmitter.emit('permission-error', permissionError);
      
      toast({
        variant: 'destructive',
        title: "Erro ao Salvar",
        description: "Você não tem permissão para editar a página inicial. Contate o suporte se você acredita que isso é um erro.",
      });
    }
  };

  if (isLoadingData) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="h-12 w-12 animate-spin" /></div>;
  }
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Editar Página Inicial</h1>
                <p className="text-muted-foreground mt-2">
                    Altere os textos, benefícios e depoimentos da sua página principal.
                </p>
            </div>
            <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Salvar Alterações
            </Button>
        </div>

        {/* Hero Section */}
        <Card>
          <CardHeader>
            <CardTitle>Seção Principal (Hero)</CardTitle>
            <CardDescription>O primeiro conteúdo que seus visitantes veem.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="heroTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Título Principal</FormLabel>
                  <FormControl>
                    <Input placeholder="Encontre seu Equilíbrio, Respire Fundo." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="heroSubtitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Subtítulo</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Transforme sua vida através da prática de Yoga..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Benefits Section */}
        <Card>
            <CardHeader>
                <CardTitle>Seção de Benefícios</CardTitle>
                <CardDescription>Liste os principais benefícios da sua prática.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {benefitFields.map((field, index) => (
                <div key={field.id} className="space-y-4 rounded-md border p-4 relative">
                     <FormField
                        control={form.control}
                        name={`benefits.${index}.icon`}
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Ícone (Nome do Lucide Icon)</FormLabel>
                            <FormControl><Input placeholder="Ex: Wind, Heart, Video" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name={`benefits.${index}.title`}
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Título</FormLabel>
                            <FormControl><Input placeholder="Corpo e Mente" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name={`benefits.${index}.description`}
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Descrição</FormLabel>
                            <FormControl><Textarea placeholder="Fortaleça seu corpo..." {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="button" variant="destructive" size="sm" onClick={() => removeBenefit(index)} className="absolute top-4 right-4">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendBenefit({ icon: 'Sparkles', title: '', description: '' })}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Adicionar Benefício
                </Button>
            </CardContent>
        </Card>

        {/* Testimonials Section */}
        <Card>
          <CardHeader>
            <CardTitle>Seção de Depoimentos</CardTitle>
            <CardDescription>Mostre o que seus alunos estão dizendo.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {testimonialFields.map((field, index) => (
              <div key={field.id} className="space-y-4 rounded-md border p-4 relative">
                <FormField
                  control={form.control}
                  name={`testimonials.${index}.avatar`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>URL do Avatar</FormLabel>
                      <FormControl><Input placeholder="https://..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name={`testimonials.${index}.name`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome do Aluno</FormLabel>
                      <FormControl><Input placeholder="Juliana S." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`testimonials.${index}.text`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Texto do Depoimento</FormLabel>
                      <FormControl><Textarea placeholder="As aulas transformaram minha rotina..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="button" variant="destructive" size="sm" onClick={() => removeTestimonial(index)} className="absolute top-4 right-4">
                    <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => appendTestimonial({ name: '', text: '', avatar: '' })}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Depoimento
            </Button>
          </CardContent>
        </Card>

        <div className="flex justify-end">
            <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Salvar Alterações
            </Button>
        </div>
      </form>
    </Form>
  );
}

    