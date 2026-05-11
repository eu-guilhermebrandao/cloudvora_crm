import { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = { title: "Configurações do Workspace" }

export default function WorkspaceSettingsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Informações do Workspace</CardTitle>
          <CardDescription>Atualize o nome e as informações do seu workspace.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Nome do Workspace</Label>
            <Input id="name" defaultValue="Minha Empresa" className="max-w-sm" />
          </div>
          <Button>Salvar alterações</Button>
        </CardContent>
      </Card>

      <Separator />

      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive">Zona de Perigo</CardTitle>
          <CardDescription>
            Ações irreversíveis que afetam todo o workspace.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive">Excluir workspace</Button>
        </CardContent>
      </Card>
    </div>
  )
}
