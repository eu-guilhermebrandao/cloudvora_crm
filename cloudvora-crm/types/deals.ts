export type DealStage =
  | "new_lead"
  | "contacted"
  | "proposal_sent"
  | "negotiation"
  | "won"
  | "lost"

export const DEAL_STAGE_LABELS: Record<DealStage, string> = {
  new_lead: "Novo Lead",
  contacted: "Contato Realizado",
  proposal_sent: "Proposta Enviada",
  negotiation: "Negociação",
  won: "Fechado Ganho",
  lost: "Fechado Perdido",
}

export const DEAL_STAGE_COLORS: Record<DealStage, string> = {
  new_lead: "bg-slate-100 text-slate-700 border-slate-200",
  contacted: "bg-blue-100 text-blue-700 border-blue-200",
  proposal_sent: "bg-amber-100 text-amber-700 border-amber-200",
  negotiation: "bg-purple-100 text-purple-700 border-purple-200",
  won: "bg-green-100 text-green-700 border-green-200",
  lost: "bg-red-100 text-red-700 border-red-200",
}

export const DEAL_STAGES_ORDERED: DealStage[] = [
  "new_lead",
  "contacted",
  "proposal_sent",
  "negotiation",
  "won",
  "lost",
]

export interface Deal {
  id: string
  workspace_id: string
  lead_id: string | null
  lead_name?: string
  title: string
  value: number
  stage: DealStage
  owner_id: string | null
  owner_name?: string
  due_date: string | null
  created_at: string
  updated_at: string
}
