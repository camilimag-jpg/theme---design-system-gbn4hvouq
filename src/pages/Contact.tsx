import { Mail, MessageCircle, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in py-12">
      <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
        <Mail className="w-8 h-8" />
      </div>
      <h1>Contato</h1>
      <p className="text-muted-foreground mb-8 max-w-md">
        Entre em contato para solicitar um diagnóstico gratuito ou tirar dúvidas sobre nossas
        soluções de automação.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-8">
        <Card className="border-border shadow-subtle">
          <CardHeader className="items-center text-center pb-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-1">
              <Mail className="w-5 h-5" />
            </div>
            <CardTitle className="text-sm">Email</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <a href="mailto:contato@yesod.com.br" className="text-sm text-primary hover:underline">
              contato@yesod.com.br
            </a>
          </CardContent>
        </Card>
        <Card className="border-border shadow-subtle transition-colors hover:border-primary/50">
          <CardHeader className="items-center text-center pb-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-1">
              <MessageCircle className="w-5 h-5" />
            </div>
            <CardTitle className="text-sm">WhatsApp</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <a
              href="https://wa.me/551153063212"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline"
            >
              +55 11 5306-3212
            </a>
          </CardContent>
        </Card>
        <Card className="border-border shadow-subtle">
          <CardHeader className="items-center text-center pb-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-1">
              <MapPin className="w-5 h-5" />
            </div>
            <CardTitle className="text-sm">Localização</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-sm text-muted-foreground mt-1">São Paulo, Brasil</p>
          </CardContent>
        </Card>
      </div>
      <a href="https://wa.me/551153063212" target="_blank" rel="noopener noreferrer">
        <Button size="lg" className="hover-scale">
          Solicitar Diagnóstico
        </Button>
      </a>
    </div>
  )
}
