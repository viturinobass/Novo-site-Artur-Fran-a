'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Upload } from 'lucide-react';

const portfolioImages = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));

export default function PortfolioPage() {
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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {portfolioImages.map(image => (
                <Card key={image.id}>
                    <CardContent className="p-0">
                        <div className="relative aspect-square w-full">
                             <Image
                                src={image.imageUrl}
                                alt={image.description}
                                fill
                                className="object-cover rounded-t-lg"
                                data-ai-hint={image.imageHint}
                            />
                        </div>
                         <div className="p-4">
                            <p className="text-sm font-medium truncate">{image.description}</p>
                            <Button variant="destructive" size="sm" className="w-full mt-2">Remover</Button>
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
    </div>
  )
}
