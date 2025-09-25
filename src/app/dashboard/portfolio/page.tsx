'use client';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Upload, Loader2, Trash2 } from 'lucide-react';
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { PortfolioItem } from '@/lib/entities';

export default function PortfolioPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const portfolioQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'teacherProfiles', user.uid, 'portfolioItems');
  }, [firestore, user]);

  const { data: portfolioItems, isLoading } = useCollection<PortfolioItem>(portfolioQuery);

  return (
    <div>
        <div className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Portfólio</h1>
                <p className="text-muted-foreground mt-2">
                    Gerencie as imagens e vídeos que aparecem no seu site.
                </p>
            </div>
            <Button>
                <Upload className="mr-2 h-4 w-4" />
                Fazer Upload
            </Button>
        </div>

        {isLoading && (
            <div className="flex justify-center items-center py-16">
                <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
            </div>
        )}
        {!isLoading && (
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {portfolioItems && portfolioItems.map(item => (
                    <Card key={item.id}>
                        <CardContent className="p-0">
                            <div className="relative aspect-square w-full">
                                <Image
                                    src={item.mediaUrl}
                                    alt={item.title}
                                    fill
                                    className="object-cover rounded-t-lg"
                                />
                            </div>
                            <div className="p-4">
                                <p className="text-sm font-medium truncate">{item.title}</p>
                                <Button variant="destructive" size="sm" className="w-full mt-2">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Remover
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                <Card className="flex items-center justify-center border-dashed aspect-square">
                    <Button variant="outline">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Adicionar Item
                    </Button>
                </Card>
            </div>
        )}
         {!isLoading && (!portfolioItems || portfolioItems.length === 0) && (
            <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg">
                <p>Seu portfólio está vazio.</p>
                <p className="text-sm mt-2">Adicione imagens e vídeos para mostrar seu trabalho.</p>
                 <Button className="mt-4">
                    <Upload className="mr-2 h-4 w-4" />
                    Fazer Upload
                </Button>
            </div>
        )}
    </div>
  )
}
