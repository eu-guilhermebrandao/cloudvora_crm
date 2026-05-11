import { Metadata } from "next"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Pipeline",
}

// KanbanBoard is a client component (drag-and-drop) — imported in M6
export default function PipelinePage() {
  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Pipeline</h1>
          <p className="text-muted-foreground text-sm mt-1">Arraste os cards para mover entre etapas</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Novo Negócio
        </Button>
      </div>
      <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm border-2 border-dashed border-border rounded-lg">
        Kanban board será implementado no M6 (feat/pipeline-ui)
      </div>
    </div>
  )
}
