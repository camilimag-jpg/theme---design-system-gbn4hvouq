import { Loader2 } from 'lucide-react'

export function LoadingSpinner() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center w-full animate-fade-in">
      <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
      <p className="text-muted-foreground">Carregando...</p>
    </div>
  )
}
