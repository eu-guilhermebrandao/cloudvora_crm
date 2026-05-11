import { Metadata } from "next"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import type { Lead } from "@/types/leads"
import { LEAD_STATUS_LABELS, LEAD_STATUS_COLORS } from "@/types/leads"

export const metadata: Metadata = {
  title: "Leads",
}

const MOCK_LEADS: Lead[] = [
  { id: "1", workspace_id: "1", name: "Ana Ferreira", email: "ana@techsolutions.com", phone: "(11) 98765-4321", company: "Tech Solutions", role: "Diretora de TI", status: "qualified", owner_id: "1", owner_name: "Guilherme S.", created_at: "2026-05-01T10:00:00Z", updated_at: "2026-05-08T14:30:00Z" },
  { id: "2", workspace_id: "1", name: "Bruno Lima", email: "bruno@grupoalfa.com.br", phone: "(21) 91234-5678", company: "Grupo Alfa", role: "CEO", status: "contacted", owner_id: "1", owner_name: "Guilherme S.", created_at: "2026-05-03T09:00:00Z", updated_at: "2026-05-09T11:00:00Z" },
  { id: "3", workspace_id: "1", name: "Carla Souza", email: "carla@varejo.com", phone: "(31) 99876-5432", company: "Varejo Plus", role: "Gerente Comercial", status: "new", owner_id: null, owner_name: undefined, created_at: "2026-05-05T15:00:00Z", updated_at: "2026-05-05T15:00:00Z" },
  { id: "4", workspace_id: "1", name: "Daniel Costa", email: "daniel@startupbeta.io", phone: "(51) 98888-7777", company: "Startup Beta", role: "CTO", status: "contacted", owner_id: "2", owner_name: "Maria O.", created_at: "2026-05-06T11:30:00Z", updated_at: "2026-05-10T09:00:00Z" },
  { id: "5", workspace_id: "1", name: "Elena Martins", email: "elena@consultoria.net", phone: "(85) 97654-3210", company: "Consultoria NET", role: "Sócia", status: "lost", owner_id: "1", owner_name: "Guilherme S.", created_at: "2026-04-20T08:00:00Z", updated_at: "2026-05-02T16:00:00Z" },
]

export default function LeadsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Leads</h1>
          <p className="text-muted-foreground text-sm mt-1">{MOCK_LEADS.length} leads cadastrados</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Novo Lead
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Nome</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">Empresa</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">Responsável</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden xl:table-cell">Criado em</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {MOCK_LEADS.map((lead) => (
              <tr key={lead.id} className="hover:bg-muted/30 transition-colors cursor-pointer">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs font-semibold bg-primary/10 text-primary">
                        {lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">{lead.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <p>{lead.company}</p>
                  {lead.role && <p className="text-xs text-muted-foreground">{lead.role}</p>}
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${LEAD_STATUS_COLORS[lead.status]}`}>
                    {LEAD_STATUS_LABELS[lead.status]}
                  </span>
                </td>
                <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground">
                  {lead.owner_name ?? "—"}
                </td>
                <td className="px-4 py-3 hidden xl:table-cell text-muted-foreground">
                  {new Date(lead.created_at).toLocaleDateString("pt-BR")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
