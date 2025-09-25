import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-4xl py-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold">Entre em Contato</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Tem alguma dúvida, sugestão ou gostaria de agendar uma aula particular? Ficarei feliz em conversar com você.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <Card>
          <CardHeader>
            <CardTitle>Envie uma Mensagem</CardTitle>
            <CardDescription>Preencha o formulário abaixo e retornarei em breve.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" placeholder="Seu nome" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="seu@email.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">Mensagem</Label>
                <Textarea id="message" placeholder="Sua mensagem..." />
              </div>
              <Button type="submit" className="w-full">Enviar Mensagem</Button>
            </form>
          </CardContent>
        </Card>
        
        <div className="space-y-8">
            <h3 className="text-2xl font-bold">Outras formas de contato</h3>
            <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                    <h4 className="font-semibold text-lg">Email</h4>
                    <p className="text-muted-foreground">Para dúvidas e parcerias.</p>
                    <a href="mailto:contato@zenithyoga.com" className="text-primary-foreground font-medium hover:underline">
                        contato@zenithyoga.com
                    </a>
                </div>
            </div>
             <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                    <h4 className="font-semibold text-lg">Telefone</h4>
                    <p className="text-muted-foreground">Para informações rápidas.</p>
                     <a href="tel:+5511999998888" className="text-primary-foreground font-medium hover:underline">
                        +55 (11) 99999-8888
                    </a>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}
