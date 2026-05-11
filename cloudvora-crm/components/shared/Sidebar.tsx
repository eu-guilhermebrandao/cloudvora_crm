"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  Kanban,
  Settings,
  ChevronDown,
  Plus,
  Building2,
  LogOut,
  Menu,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useState } from "react"

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/pipeline", label: "Pipeline", icon: Kanban },
  { href: "/settings", label: "Configurações", icon: Settings },
]

const MOCK_WORKSPACES = [
  { id: "1", name: "Minha Empresa", plan: "Pro" },
  { id: "2", name: "Freelance", plan: "Free" },
]

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-1">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
            pathname.startsWith(href)
              ? "bg-sidebar-primary text-sidebar-primary-foreground"
              : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          )}
        >
          <Icon className="h-4 w-4 shrink-0" />
          {label}
        </Link>
      ))}
    </nav>
  )
}

function WorkspaceSwitcher() {
  const [activeWorkspace, setActiveWorkspace] = useState(MOCK_WORKSPACES[0])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
      >
        <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground text-xs font-bold shrink-0">
          {activeWorkspace.name[0]}
        </div>
        <span className="flex-1 truncate text-left">{activeWorkspace.name}</span>
        {activeWorkspace.plan === "Pro" && (
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
            Pro
          </Badge>
        )}
        <ChevronDown className="h-3 w-3 shrink-0 opacity-60" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        {MOCK_WORKSPACES.map((ws) => (
          <DropdownMenuItem key={ws.id} onClick={() => setActiveWorkspace(ws)} className="gap-2">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-primary text-primary-foreground text-xs font-bold">
              {ws.name[0]}
            </div>
            <span className="flex-1 truncate">{ws.name}</span>
            {ws.plan === "Pro" && (
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
                Pro
              </Badge>
            )}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="gap-2 text-muted-foreground">
          <Plus className="h-4 w-4" />
          Criar workspace
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function UserMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0">
          GS
        </div>
        <div className="flex-1 min-w-0 text-left">
          <p className="text-sm font-medium truncate">Guilherme Silva</p>
          <p className="text-xs text-muted-foreground truncate">guilherme@empresa.com</p>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuItem className="gap-2">
          <Building2 className="h-4 w-4" />
          Configurações
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="gap-2 text-destructive focus:text-destructive">
          <LogOut className="h-4 w-4" />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-4 border-b border-sidebar-border">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Zap className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="text-base font-bold text-sidebar-foreground">Cloudvora</span>
      </div>

      {/* Workspace switcher */}
      <div className="px-2 py-3 border-b border-sidebar-border">
        <WorkspaceSwitcher />
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-auto px-2 py-3">
        <NavLinks onNavigate={onNavigate} />
      </div>

      {/* User */}
      <div className="border-t border-sidebar-border px-2 py-3">
        <UserMenu />
      </div>
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col">
      <SidebarContent />
    </aside>
  )
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="md:hidden flex items-center justify-center h-9 w-9 rounded-md hover:bg-accent transition-colors">
        <Menu className="h-5 w-5" />
        <span className="sr-only">Abrir menu</span>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-60">
        <SidebarContent onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  )
}
