import { Metadata } from "next"
import { Check, Zap } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = { title: "Plano e Cobrança" }

const FREE_FEATURES = ["Até 2 colaboradores", "Até 50 leads", "Pipeline Kanban", "Atividades e timeline"]
const PRO_FEATURES = ["Colaboradores ilimitados", "Leads ilimitados", "Pipeline Kanban", "Atividades e timeline", "Relatórios avançados", "Suporte prioritário"]

export default function BillingPage() {
  const currentPlan = "free"

  return (
    <div className="space-y-6">
      {/* Current plan */}
      <Card>
        <CardHeader>
          <CardTitle>Plano atual</CardTitle>
          <CardDescription>Você está no plano Free.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4 text-sm">
            <div className="space-y-1">
              <p className="text-muted-foreground">Leads</p>
              <p className="font-semibold">12 / 50</p>
            </div>
            <div className="w-px bg-border" />
            <div className="space-y-1">
              <p className="text-muted-foreground">Membros</p>
              <p className="font-semibold">2 / 2</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Plans */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Free */}
        <Card className={currentPlan === "free" ? "border-primary" : ""}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Free</CardTitle>
              {currentPlan === "free" && <Badge>Plano atual</Badge>}
            </div>
            <p className="text-2xl font-bold">R$ 0<span className="text-sm font-normal text-muted-foreground">/mês</span></p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-500 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Pro */}
        <Card className="border-primary relative overflow-hidden">
          <div className="absolute top-3 right-3">
            <Badge className="gap-1 bg-primary">
              <Zap className="h-3 w-3" />
              Recomendado
            </Badge>
          </div>
          <CardHeader>
            <CardTitle className="text-base">Pro</CardTitle>
            <p className="text-2xl font-bold">R$ 49<span className="text-sm font-normal text-muted-foreground">/mês</span></p>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              {PRO_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-500 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Button className="w-full gap-2">
              <Zap className="h-4 w-4" />
              Fazer upgrade para Pro
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
