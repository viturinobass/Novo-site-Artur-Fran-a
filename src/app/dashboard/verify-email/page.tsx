
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useUser } from '@/firebase';
import { sendEmailVerification } from 'firebase/auth';
import { Loader2, MailCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function VerifyEmailPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    // Se o usuário já estiver verificado, redireciona para o painel
    if (user && user.emailVerified) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleResendEmail = async () => {
    if (!user) return;
    setIsSending(true);
    try {
      await sendEmailVerification(user);
      toast({
        title: 'E-mail Enviado!',
        description: 'Um novo link de verificação foi enviado para o seu e-mail.',
      });
    } catch (error: any) {
      console.error("Erro ao enviar e-mail de verificação:", error);
      toast({
        variant: 'destructive',
        title: 'Erro ao Enviar',
        description: 'Não foi possível enviar o e-mail. Tente novamente mais tarde.',
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleCheckVerification = async () => {
    if (!user) return;
    setIsChecking(true);
    
    // 1. Recarrega os dados do usuário do Firebase Auth
    await user.reload();

    // 2. Força a atualização do token de identidade para obter o novo status `email_verified`
    await user.getIdToken(true);
    
    // 3. Verifica o status atualizado
    if (user.emailVerified) {
      toast({
        title: 'E-mail Verificado!',
        description: 'Redirecionando para o painel...',
        className: 'bg-green-100 dark:bg-green-900',
      });
      router.push('/dashboard');
    } else {
       toast({
        variant: 'destructive',
        title: 'E-mail Ainda não Verificado',
        description: 'Por favor, verifique sua caixa de entrada (e spam) e clique no link.',
      });
    }
    setIsChecking(false);
  };
  
  if (isUserLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-2xl">Verifique seu E-mail</CardTitle>
          <CardDescription>
            Um link de confirmação foi enviado para <strong>{user?.email}</strong>. Por favor, clique no link para ativar sua conta e acessar o painel.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Depois de clicar no link de verificação no seu e-mail, clique no botão abaixo.
          </p>
          <Button onClick={handleCheckVerification} disabled={isChecking} className="w-full">
            {isChecking ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <MailCheck className="mr-2 h-4 w-4" />
            )}
            Já verifiquei, acessar o painel
          </Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Ou
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Não recebeu o e-mail? Verifique sua pasta de spam ou</p>
          <Button variant="outline" onClick={handleResendEmail} disabled={isSending} className="w-full">
            {isSending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Reenviar e-mail de verificação
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
