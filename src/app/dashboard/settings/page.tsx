'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUser } from "@/firebase";

export default function SettingsPage() {
    const { user } = useUser();

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">
                    Configurações
                </h1>
                <p className="text-muted-foreground mt-2">
                    Gerencie as informações da sua conta e preferências.
                </p>
            </div>

            <div className="grid gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Perfil</CardTitle>
                        <CardDescription>
                            Informações da sua conta. O email não pode ser alterado.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" value={user?.email || ''} disabled />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="name">Nome (em breve)</Label>
                            <Input id="name" placeholder="Seu nome" disabled/>
                        </div>
                        <Button disabled>Salvar Alterações</Button>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Senha</CardTitle>
                        <CardDescription>
                            Altere sua senha de acesso.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="space-y-2">
                            <Label htmlFor="current-password">Senha Atual</Label>
                            <Input id="current-password" type="password" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="new-password">Nova Senha</Label>
                            <Input id="new-password" type="password" />
                        </div>
                        <Button disabled>Alterar Senha</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
