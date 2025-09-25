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
import type { YogaClass } from '@/lib/entities';
import { collection, doc } from 'firebase/firestore';
import { ClassForm } from './class-form';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function ClassesPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const [isFormOpen, setFormOpen] = useState(false);
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<YogaClass | undefined>(undefined);
  const [classToDelete, setClassToDelete] = useState<YogaClass | null>(null);

  const yogaClassesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'teacherProfiles', user.uid, 'yogaClasses');
  }, [firestore, user]);

  const { data: classes, isLoading } = useCollection<YogaClass>(yogaClassesQuery);

  const handleEdit = (cls: YogaClass) => {
    setSelectedClass(cls);
    setFormOpen(true);
  };
  
  const handleCreate = () => {
    setSelectedClass(undefined);
    setFormOpen(true);
  };
  
  const handleDeleteRequest = (cls: YogaClass) => {
    setClassToDelete(cls);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (classToDelete && user && firestore) {
      const docRef = doc(firestore, 'teacherProfiles', user.uid, 'yogaClasses', classToDelete.id);
      deleteDocumentNonBlocking(docRef);
    }
    setDeleteDialogOpen(false);
    setClassToDelete(null);
  };


  return (
    <>
      <ClassForm 
        isOpen={isFormOpen}
        setIsOpen={setFormOpen}
        yogaClass={selectedClass}
      />
       <AlertDialog open={isDeleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. Isso irá deletar permanentemente a aula
              "{classToDelete?.title}".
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
              <CardTitle>Aulas</CardTitle>
              <CardDescription>
                Gerencie suas aulas gravadas e ao vivo.
              </CardDescription>
            </div>
            <Button onClick={handleCreate}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Nova Aula
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading && (
              <div className="flex justify-center items-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
          )}
          {!isLoading && classes && (
              <Table>
              <TableHeader>
                  <TableRow>
                  <TableHead>Título</TableHead>
                  <TableHead>Preço</TableHead>
                  <TableHead>Duração</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {classes.map((cls) => (
                  <TableRow key={cls.id}>
                      <TableCell className="font-medium">{cls.title}</TableCell>
                      <TableCell>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cls.price)}</TableCell>
                      <TableCell>{cls.duration} min</TableCell>
                      <TableCell>
                          <Badge variant="secondary">{cls.classType}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Abrir menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEdit(cls)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteRequest(cls)}>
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
           {!isLoading && (!classes || classes.length === 0) && (
              <div className="text-center py-8 text-muted-foreground">
                  <p>Nenhuma aula encontrada.</p>
                  <p className="text-sm">Clique em "Nova Aula" para começar.</p>
              </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
