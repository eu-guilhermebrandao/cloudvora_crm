import { Metadata } from "next"
import { Plus } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = { title: "Membros" }

const MOCK_MEMBERS = [
  { id: "1", name: "Guilherme Silva", email: "guilherme@empresa.com", role: "admin" as const, initials: "GS" },
  { id: "2", name: "Maria Oliveira", email: "maria@empresa.com", role: "member" as const, initials: "MO" },
]

const ROLE_LABELS = { admin: "Admin", member: "Membro" }

export default function MembersPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Membros do Workspace</CardTitle>
            <CardDescription>Gerencie quem tem acesso ao workspace.</CardDescription>
          </div>
          <Button className="gap-2" size="sm">
            <Plus className="h-4 w-4" />
            Convidar
          </Button>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {MOCK_MEMBERS.map((member) => (
              <div key={member.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="text-xs font-semibold bg-primary/10 text-primary">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={member.role === "admin" ? "default" : "secondary"}>
                    {ROLE_LABELS[member.role]}
                  </Badge>
                  {member.role !== "admin" && (
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive h-8">
                      Remover
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Plano Free: 2 de 2 membros usados.{" "}
            <a href="/settings/billing" className="text-primary hover:underline">
              Fazer upgrade para Pro
            </a>{" "}
            para membros ilimitados.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
