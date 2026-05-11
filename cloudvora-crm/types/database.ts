// Generated via: supabase gen types typescript
// Placeholder — will be replaced after M10 (Supabase Schema)

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      workspaces: {
        Row: {
          id: string
          name: string
          slug: string
          logo_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database["public"]["Tables"]["workspaces"]["Row"], "id" | "created_at" | "updated_at">
        Update: Partial<Database["public"]["Tables"]["workspaces"]["Insert"]>
      }
      workspace_members: {
        Row: {
          id: string
          workspace_id: string
          user_id: string
          role: "admin" | "member"
          created_at: string
        }
        Insert: Omit<Database["public"]["Tables"]["workspace_members"]["Row"], "id" | "created_at">
        Update: Partial<Database["public"]["Tables"]["workspace_members"]["Insert"]>
      }
      leads: {
        Row: {
          id: string
          workspace_id: string
          name: string
          email: string | null
          phone: string | null
          company: string | null
          role: string | null
          status: "new" | "contacted" | "qualified" | "lost"
          owner_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database["public"]["Tables"]["leads"]["Row"], "id" | "created_at" | "updated_at">
        Update: Partial<Database["public"]["Tables"]["leads"]["Insert"]>
      }
      activities: {
        Row: {
          id: string
          lead_id: string
          workspace_id: string
          user_id: string
          type: "call" | "email" | "meeting" | "note"
          title: string
          description: string | null
          created_at: string
        }
        Insert: Omit<Database["public"]["Tables"]["activities"]["Row"], "id" | "created_at">
        Update: Partial<Database["public"]["Tables"]["activities"]["Insert"]>
      }
      deals: {
        Row: {
          id: string
          workspace_id: string
          lead_id: string | null
          title: string
          value: number
          stage: "new_lead" | "contacted" | "proposal_sent" | "negotiation" | "won" | "lost"
          owner_id: string | null
          due_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database["public"]["Tables"]["deals"]["Row"], "id" | "created_at" | "updated_at">
        Update: Partial<Database["public"]["Tables"]["deals"]["Insert"]>
      }
      subscriptions: {
        Row: {
          id: string
          workspace_id: string
          plan: "free" | "pro"
          status: "active" | "canceled" | "past_due"
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          current_period_end: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database["public"]["Tables"]["subscriptions"]["Row"], "id" | "created_at" | "updated_at">
        Update: Partial<Database["public"]["Tables"]["subscriptions"]["Insert"]>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: {
      lead_status: "new" | "contacted" | "qualified" | "lost"
      deal_stage: "new_lead" | "contacted" | "proposal_sent" | "negotiation" | "won" | "lost"
      member_role: "admin" | "member"
      subscription_plan: "free" | "pro"
    }
  }
}
