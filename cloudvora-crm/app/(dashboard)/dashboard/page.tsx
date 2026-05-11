import { Metadata } from "next"
import { Users, TrendingUp, DollarSign, Percent, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Dashboard",
}

const KPI_CARDS = [
  {
    title: "Total de Leads",
    value: "248",
    change: "+12%",
    trend: "up",
    icon: Users,
    description: "vs. mês anterior",
  },
  {
    title: "Negócios Abertos",
    value: "34",
    change: "+5%",
    trend: "up",
    icon: TrendingUp,
    description: "vs. mês anterior",
  },
  {
    title: "Valor do Pipeline",
    value: "R$ 182.400",
    change: "+23%",
    trend: "up",
    icon: DollarSign,
    description: "vs. mês anterior",
  },
  {
    title: "Taxa de Conversão",
    value: "14,3%",
    change: "-2,1%",
    trend: "down",
    icon: Percent,
    description: "vs. mês anterior",
  },
]

const UPCOMING_DEALS = [
  { id: 1, title: "Proposta ERP — Tech Solutions", value: "R$ 28.000", stage: "Proposta Enviada", daysLeft: 2 },
  { id: 2, title: "Consultoria — Grupo Alfa", value: "R$ 12.500", stage: "Negociação", daysLeft: 4 },
  { id: 3, title: "Software SaaS — Startup Beta", value: "R$ 8.900", stage: "Contato Realizado", daysLeft: 6 },
  { id: 4, title: "Licença Anual — Varejo Plus", value: "R$ 45.000", stage: "Proposta Enviada", daysLeft: 7 },
]

const STAGE_COLORS: Record<string, string> = {
  "Novo Lead": "bg-slate-100 text-slate-700",
  "Contato Realizado": "bg-blue-100 text-blue-700",
  "Proposta Enviada": "bg-amber-100 text-amber-700",
  "Negociação": "bg-purple-100 text-purple-700",
  "Fechado Ganho": "bg-green-100 text-green-700",
  "Fechado Perdido": "bg-red-100 text-red-700",
}

const FUNNEL_DATA = [
  { stage: "Novo Lead", count: 248, color: "bg-slate-400" },
  { stage: "Contato Realizado", count: 164, color: "bg-blue-400" },
  { stage: "Proposta Enviada", count: 89, color: "bg-amber-400" },
  { stage: "Negociação", count: 52, color: "bg-purple-400" },
  { stage: "Fechado Ganho", count: 34, color: "bg-green-400" },
]

export default function DashboardPage() {
  const maxCount = FUNNEL_DATA[0].count

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Visão geral do seu pipeline comercial</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {KPI_CARDS.map(({ title, value, change, trend, icon: Icon, description }) => (
          <Card key={title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{value}</p>
              <div className="flex items-center gap-1 mt-1">
                {trend === "up" ? (
                  <ArrowUpRight className="h-3.5 w-3.5 text-green-600" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5 text-red-500" />
                )}
                <span
                  className={`text-xs font-medium ${trend === "up" ? "text-green-600" : "text-red-500"}`}
                >
                  {change}
                </span>
                <span className="text-xs text-muted-foreground">{description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Funnel + Upcoming Deals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Funnel Chart (mock visual) */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Funil de Vendas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {FUNNEL_DATA.map(({ stage, count, color }) => {
                const width = Math.round((count / maxCount) * 100)
                return (
                  <div key={stage} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{stage}</span>
                      <span className="font-medium">{count}</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full ${color} transition-all`}
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Deals */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Negócios com Prazo Próximo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {UPCOMING_DEALS.map(({ id, title, value, stage, daysLeft }) => (
                <div
                  key={id}
                  className="flex items-center justify-between gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${STAGE_COLORS[stage] ?? "bg-muted text-muted-foreground"}`}
                      >
                        {stage}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold">{value}</p>
                    <p
                      className={`text-xs mt-0.5 ${daysLeft <= 3 ? "text-red-500 font-medium" : "text-muted-foreground"}`}
                    >
                      {daysLeft}d restantes
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
