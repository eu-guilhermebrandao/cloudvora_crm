export type LeadStatus = "new" | "contacted" | "qualified" | "lost"

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: "Novo",
  contacted: "Contato Realizado",
  qualified: "Qualificado",
  lost: "Perdido",
}

export const LEAD_STATUS_COLORS: Record<LeadStatus, string> = {
  new: "bg-slate-100 text-slate-700",
  contacted: "bg-blue-100 text-blue-700",
  qualified: "bg-green-100 text-green-700",
  lost: "bg-red-100 text-red-700",
}

export interface Lead {
  id: string
  workspace_id: string
  name: string
  email: string | null
  phone: string | null
  company: string | null
  role: string | null
  status: LeadStatus
  owner_id: string | null
  owner_name?: string
  created_at: string
  updated_at: string
}

export type ActivityType = "call" | "email" | "meeting" | "note"

export const ACTIVITY_TYPE_LABELS: Record<ActivityType, string> = {
  call: "Ligação",
  email: "E-mail",
  meeting: "Reunião",
  note: "Nota",
}

export const ACTIVITY_TYPE_ICONS: Record<ActivityType, string> = {
  call: "Phone",
  email: "Mail",
  meeting: "Calendar",
  note: "FileText",
}

export interface Activity {
  id: string
  lead_id: string
  workspace_id: string
  user_id: string
  user_name?: string
  type: ActivityType
  title: string
  description: string | null
  created_at: string
}
