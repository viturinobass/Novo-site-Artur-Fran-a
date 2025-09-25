'use client';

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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

const classes = [
  {
    id: '1',
    title: 'Yoga para Iniciantes',
    price: 'R$ 49,90',
    duration: '60 min',
    tags: ['Iniciante', 'Hatha'],
  },
  {
    id: '2',
    title: 'Vinyasa Flow Energizante',
    price: 'R$ 59,90',
    duration: '75 min',
    tags: ['Intermediário', 'Vinyasa'],
  },
  {
    id: '3',
    title: 'Meditação e Mindfulness',
    price: 'R$ 39,90',
    duration: '30 min',
    tags: ['Todos os Níveis', 'Meditação'],
  },
];

export default function ClassesPage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Aulas</CardTitle>
            <CardDescription>
              Gerencie suas aulas gravadas e ao vivo.
            </CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Nova Aula
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Título</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Duração</TableHead>
              <TableHead>Tags</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {classes.map((cls) => (
              <TableRow key={cls.id}>
                <TableCell className="font-medium">{cls.title}</TableCell>
                <TableCell>{cls.price}</TableCell>
                <TableCell>{cls.duration}</TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    {cls.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">
                    Editar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
