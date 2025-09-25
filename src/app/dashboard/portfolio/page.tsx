'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Loader2, Trash2 } from 'lucide-react';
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
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import type { PortfolioItem } from '@/lib/entities';
import { PortfolioForm } from './portfolio-form';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function PortfolioPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const [isFormOpen, setFormOpen] = useState(false);
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | undefined>(undefined);
  const [itemToDelete, setItemToDelete] = useState<PortfolioItem | null>(null);

  const portfolioQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'teacherProfiles', user.uid, 'portfolioItems');
  }, [firestore, user]);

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
    if (itemToDelete && user && firestore) {
      const docRef = doc(firestore, 'teacherProfiles', user.uid, 'portfolioItems', itemToDelete.id);
      deleteDocumentNonBlocking(docRef);
    }
    setDeleteDialogOpen(false);
    setItemToDelete(null);
  };

  const renderCard = (item: PortfolioItem) => (
     <Card key={item.id} className="group relative overflow-hidden">
        <CardContent className="p-0">
            <div className="relative aspect-square w-full">
                <Image
                    src={item.mediaUrl}
                    alt={item.title}
                    fill
                    className="object-cover rounded-t-lg transition-transform group-hover:scale-105"
                />
            </div>
            <div className="p-4">
                <p className="text-sm font-medium truncate">{item.title}</p>
                 <div className="flex gap-2 mt-2">
                    <Button variant="outline" size="sm" className="w-full" onClick={() => handleEdit(item)}>
                        Editar
                    </Button>
                    <Button variant="destructive" size="sm" className="w-full" onClick={() => handleDeleteRequest(item)}>
                        <Trash2 className="mr-2 h-4 w-4" />
                        Remover
                    </Button>
                </div>
            </div>
        </CardContent>
    </Card>
  )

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

        <div>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Portfólio</h1>
                    <p className="text-muted-foreground mt-2">
                        Gerencie as imagens e vídeos que aparecem no seu site.
                    </p>
                </div>
                <Button onClick={handleCreate}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Adicionar Item
                </Button>
            </div>

            {isLoading && (
                <div className="flex justify-center items-center py-16">
                    <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
                </div>
            )}
            {!isLoading && portfolioItems && portfolioItems.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
        </div>
    </>
  )
}
