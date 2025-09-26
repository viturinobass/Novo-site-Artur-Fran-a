
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getHomePageContent, updateHomePageContent } from '@/ai/flows/content-editor-flow';
import { HomePage } from '@/lib/entities';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminPage() {
  const [content, setContent] = useState<HomePage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchContent = async () => {
      setIsLoading(true);
      try {
        const currentContent = await getHomePageContent();
        setContent(currentContent);
      } catch (error) {
        console.error('Failed to fetch content:', error);
        toast({
          variant: 'destructive',
          title: 'Erro ao carregar conteúdo',
          description: 'Não foi possível buscar os dados da página inicial.',
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchContent();
  }, [toast]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    section: keyof HomePage | 'about' | 'classes' | 'cta',
    index?: number,
    field?: string
  ) => {
    if (!content) return;
  
    const { name, value } = e.target;
    let newContent = { ...content };
  
    if (section === 'about' && newContent.about) {
      newContent.about = { ...newContent.about, [name]: value };
    } else if (section === 'classes' && newContent.classes) {
      newContent.classes = { ...newContent.classes!, [name]: value };
    } else if (section === 'cta' && newContent.cta) {
        newContent.cta = { ...newContent.cta!, [name]: value };
    } else if (index !== undefined && field && (section === 'benefits' || section === 'testimonials' || section === 'featuredClasses')) {
        const sectionArray = newContent[section] as any[];
        if (sectionArray) {
            const newSectionArray = [...sectionArray];
            newSectionArray[index] = { ...newSectionArray[index], [field]: value };
            (newContent as any)[section] = newSectionArray;
        }
    } else {
      (newContent as any)[name] = value;
    }
  
    setContent(newContent);
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setImageUrl: (url: string) => void
  ) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  
  
  const handleSave = async () => {
    if (!content) return;

    setIsSaving(true);
    try {
      await updateHomePageContent(content);
      toast({
        title: 'Conteúdo salvo!',
        description: 'As alterações na página inicial foram salvas com sucesso.',
      });
    } catch (error) {
      console.error('Failed to save content:', error);
      toast({
        variant: 'destructive',
        title: 'Erro ao salvar',
        description: 'Não foi possível salvar as alterações.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto py-10 px-4">
        <div className="space-y-8">
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="container mx-auto py-10 px-4 text-center">
        <p className="text-destructive">Não foi possível carregar o conteúdo para edição.</p>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Editar Página Inicial</h1>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Salvando...' : 'Salvar Alterações'}
        </Button>
      </div>

      <div className="space-y-8">
        <Card>
          <CardHeader><CardTitle>Seção Hero</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="heroTitle">Título Principal</Label>
              <Input
                id="heroTitle"
                name="heroTitle"
                value={content.heroTitle}
                onChange={(e) => handleInputChange(e, 'heroTitle')}
              />
            </div>
            <div>
              <Label htmlFor="heroSubtitle">Subtítulo</Label>
              <Textarea
                id="heroSubtitle"
                name="heroSubtitle"
                value={content.heroSubtitle}
                onChange={(e) => handleInputChange(e, 'heroSubtitle')}
              />
            </div>
            <div className="space-y-2">
                <Label>Imagem de Capa</Label>
                {content.heroImageUrl && (
                    <div className='relative w-full h-48'>
                    <Image
                        src={content.heroImageUrl}
                        alt="Imagem de capa atual"
                        fill
                        className="object-cover rounded-md border"
                    />
                    </div>
                )}
                <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setContent(c => c ? {...c, heroImageUrl: url} : null))}
                    className="file:text-primary-foreground file:bg-primary"
                />
            </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader><CardTitle>Seção Sobre a Professora</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="aboutTitle">Título</Label>
                    <Input
                        id="aboutTitle"
                        name="title"
                        value={content.about?.title || ''}
                        onChange={(e) => handleInputChange(e, 'about')}
                    />
                </div>
                <div>
                    <Label htmlFor="aboutDescription">Descrição</Label>
                    <Textarea
                        id="aboutDescription"
                        name="description"
                        value={content.about?.description || ''}
                        onChange={(e) => handleInputChange(e, 'about')}
                    />
                </div>
                <div>
                    <Label htmlFor="aboutClosing">Texto de Encerramento</Label>
                    <Textarea
                        id="aboutClosing"
                        name="closing"
                        value={content.about?.closing || ''}
                        onChange={(e) => handleInputChange(e, 'about')}
                    />
                </div>
                <div>
                    <Label htmlFor="aboutCta">Texto do Botão (CTA)</Label>
                    <Input
                        id="aboutCta"
                        name="cta"
                        value={content.about?.cta || ''}
                        onChange={(e) => handleInputChange(e, 'about')}
                    />
                </div>
                 <div className="space-y-2">
                    <Label>Foto da Professora</Label>
                    {content.about?.aboutImageUrl && (
                        <div className='relative w-48 h-48'>
                        <Image
                            src={content.about.aboutImageUrl}
                            alt="Foto atual da professora"
                            fill
                            className="object-cover rounded-full border"
                        />
                        </div>
                    )}
                    <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, (url) => setContent(c => c && c.about ? {...c, about: {...c.about, aboutImageUrl: url}} : null))}
                        className="file:text-primary-foreground file:bg-primary"
                    />
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader><CardTitle>Seção de Benefícios</CardTitle></CardHeader>
            <CardContent className="space-y-6">
                {content.benefits?.map((benefit, index) => (
                <div key={index} className="space-y-4 p-4 border rounded-md">
                    <div>
                    <Label>Título do Benefício</Label>
                    <Input
                        value={benefit.title}
                        onChange={(e) => handleInputChange(e, 'benefits', index, 'title')}
                    />
                    </div>
                    <div>
                    <Label>Descrição do Benefício</Label>
                    <Textarea
                        value={benefit.description}
                        onChange={(e) => handleInputChange(e, 'benefits', index, 'description')}
                    />
                    </div>
                </div>
                ))}
            </CardContent>
        </Card>

        <Card>
            <CardHeader><CardTitle>Seção de Depoimentos</CardTitle></CardHeader>
            <CardContent className="space-y-6">
                {content.testimonials?.map((testimonial, index) => (
                    <div key={index} className="space-y-4 p-4 border rounded-md">
                    <div>
                        <Label>Nome do Aluno</Label>
                        <Input
                            value={testimonial.name}
                            onChange={(e) => handleInputChange(e, 'testimonials', index, 'name')}
                        />
                    </div>
                     <div>
                        <Label>URL da Imagem do Avatar</Label>
                        <Input
                            value={testimonial.avatar || ''}
                            onChange={(e) => handleInputChange(e, 'testimonials', index, 'avatar')}
                        />
                    </div>
                    <div>
                        <Label>Texto do Depoimento</Label>
                        <Textarea
                            value={testimonial.text}
                            onChange={(e) => handleInputChange(e, 'testimonials', index, 'text')}
                        />
                    </div>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Seção Aulas (Título)</CardTitle></CardHeader>
          <CardContent className="space-y-4">
              <div>
                  <Label htmlFor="classesTitle">Título</Label>
                  <Input
                      id="classesTitle"
                      name="title"
                      value={content.classes?.title || ''}
                      onChange={(e) => handleInputChange(e, 'classes')}
                  />
              </div>
              <div>
                  <Label htmlFor="classesDescription">Descrição</Label>
                  <Textarea
                      id="classesDescription"
                      name="description"
                      value={content.classes?.description || ''}
                      onChange={(e) => handleInputChange(e, 'classes')}
                  />
              </div>
          </CardContent>
        </Card>


        <Card>
            <CardHeader><CardTitle>Aulas em Destaque</CardTitle></CardHeader>
            <CardContent className="space-y-6">
                {content.featuredClasses?.map((cls, index) => {
                    return (
                        <div key={cls.id} className="space-y-4 p-4 border rounded-md">
                            <h3 className="font-semibold">Aula #{index + 1}</h3>
                            <div className="space-y-2">
                                <Label>Imagem da Aula</Label>
                                {cls.imageUrl && (
                                    <div className='relative w-full h-48'>
                                    <Image
                                        src={cls.imageUrl}
                                        alt={`Imagem para ${cls.title}`}
                                        fill
                                        className="object-cover rounded-md border"
                                    />
                                    </div>
                                )}
                                <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e, (url) => {
                                        if (!content || !content.featuredClasses) return;
                                        const newClasses = [...content.featuredClasses];
                                        newClasses[index] = { ...newClasses[index], imageUrl: url };
                                        setContent({ ...content, featuredClasses: newClasses });
                                    })}
                                    className="file:text-primary-foreground file:bg-primary"
                                />
                            </div>
                            <div>
                                <Label>Título da Aula</Label>
                                <Input
                                    value={cls.title}
                                    onChange={(e) => handleInputChange(e, 'featuredClasses', index, 'title')}
                                />
                            </div>
                            <div>
                                <Label>Descrição</Label>
                                <Textarea
                                    value={cls.description}
                                    onChange={(e) => handleInputChange(e, 'featuredClasses', index, 'description')}
                                />
                            </div>
                            <div>
                                <Label>Preço</Label>
                                <Input
                                    value={cls.price}
                                    onChange={(e) => handleInputChange(e, 'featuredClasses', index, 'price')}
                                />
                            </div>
                        </div>
                    );
                })}
            </CardContent>
        </Card>
        <Card>
            <CardHeader><CardTitle>Seção de Chamada para Ação (CTA)</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="ctaTitle">Título</Label>
                    <Input
                        id="ctaTitle"
                        name="title"
                        value={content.cta?.title || ''}
                        onChange={(e) => handleInputChange(e, 'cta')}
                    />
                </div>
                <div>
                    <Label htmlFor="ctaDescription">Descrição</Label>
                    <Textarea
                        id="ctaDescription"
                        name="description"
                        value={content.cta?.description || ''}
                        onChange={(e) => handleInputChange(e, 'cta')}
                    />
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
