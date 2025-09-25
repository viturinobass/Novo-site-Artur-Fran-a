'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Loader2, Youtube, Edit, MoreHorizontal, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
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
import { useCollection, useFirestore, useMemoFirebase, deleteDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import type { PortfolioItem } from '@/lib/entities';
import { PortfolioForm } from './portfolio-form';

function getYoutubeThumbnail(url: string): string {
    try {
        const videoId = new URL(url).searchParams.get('v');
        if (videoId) {
            return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        }
        const shortUrlMatch = url.match(/youtu\.be\/([^?]+)/);
        if(shortUrlMatch && shortUrlMatch[1]) {
            return `https://img.youtube.com/vi/${shortUrlMatch[1]}/hqdefault.jpg`;
        }
    } catch (e) {
        // Fallback for invalid URLs
        return 'https://placehold.co/600x400/e2e8f0/e2e8f0';
    }
    // Fallback for URLs that are not from YouTube
    return 'https://placehold.co/600x400/e2e8f0/e2e8f0';
}

// Hardcoded teacher ID since we disabled login for now
const TEACHER_ID = 'g33uCjDy1CaHqgAmmQ2T3u1LpM72';

export default function PortfolioPage() {
  const firestore = useFirestore();

  const [isFormOpen, setFormOpen] = useState(false);
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | undefined>(undefined);
  const [itemToDelete, setItemToDelete] = useState<PortfolioItem | null>(null);

  const portfolioQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'teacherProfiles', TEACHER_ID, 'portfolioItems');
  }, [firestore]);

  const { data: portfolioItems, isLoading } = useCollection<PortfolioItem>(portfolioQuery);

  const handleEdit = (item: PortfolioItem) => {
    setSelectedItem(item);
    setFormOpen(true);
  };

  const handleCreate = () => {
    setSelectedItem(undefined);
    setFormOpen(true);
  };
  
  const handleDeleteRequest = (item: PortfolioItem) => {
    setItemToDelete(item);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (itemToDelete && firestore) {
      const docRef = doc(firestore, 'teacherProfiles', TEACHER_ID, 'portfolioItems', itemToDelete.id);
      deleteDocumentNonBlocking(docRef);
    }
    setDeleteDialogOpen(false);
    setItemToDelete(null);
  };

  const renderCard = (item: PortfolioItem) => {
    const isVideo = item.mediaType === 'video';
    const thumbnailUrl = isVideo ? getYoutubeThumbnail(item.mediaUrl) : item.mediaUrl;

    return (
     <Card key={item.id} className="group overflow-hidden flex flex-col">
        <div className="relative aspect-video w-full bg-muted rounded-t-lg">
            <Image
                src={thumbnailUrl}
                alt={item.title}
                fill
                className="object-cover transition-transform group-hover:scale-105"
            />
             {isVideo && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <Youtube className="h-12 w-12 text-white/80" />
                </div>
            )}
        </div>
        <div className="p-4 flex justify-between items-start flex-grow">
            <div>
                <p className="font-semibold text-sm leading-snug">{item.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0 shrink-0">
                  <span className="sr-only">Abrir menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleEdit(item)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Editar
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteRequest(item)}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Remover
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
    </Card>
    );
  }

  return (
    <>
        <PortfolioForm
            isOpen={isFormOpen}
            setIsOpen={setFormOpen}
            portfolioItem={selectedItem}
        />
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
            <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                <AlertDialogDescription>
                Esta ação não pode ser desfeita. Isso irá deletar permanentemente o item
                "{itemToDelete?.title}".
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
                        <CardTitle>Portfólio</CardTitle>
                        <CardDescription>
                            Gerencie as imagens e vídeos que aparecem no seu site.
                        </CardDescription>
                    </div>
                    <Button onClick={handleCreate}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Adicionar Item
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                {isLoading && (
                    <div className="flex justify-center items-center py-16">
                        <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
                    </div>
                )}
                {!isLoading && portfolioItems && portfolioItems.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {portfolioItems.map(renderCard)}
                    </div>
                )}
                {!isLoading && (!portfolioItems || portfolioItems.length === 0) && (
                    <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg">
                        <p>Seu portfólio está vazio.</p>
                        <p className="text-sm mt-2">Adicione imagens e vídeos para mostrar seu trabalho.</p>
                        <Button className="mt-4" onClick={handleCreate}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Adicionar Item
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    </>
  )
}
