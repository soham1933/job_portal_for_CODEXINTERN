"use client"

import { Briefcase, FileText, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/client"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import type { User } from "@supabase/supabase-js" 

interface HeaderProps {
  applicationsCount: number
  onViewApplications: () => void
}

export default function Header({ applicationsCount, onViewApplications }: HeaderProps) {
  const [user, setUser] = useState<User | null>(null) 
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/auth/login")
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 animate-fade-in min-w-0">
          <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg flex-shrink-0">
            <Briefcase className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-foreground truncate">JobKhoj</h1>
            <p className="text-xs text-muted-foreground hidden sm:block">Find Your Dream Job</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            onClick={onViewApplications}
            variant="outline"
            className="gap-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105 bg-transparent text-sm sm:text-base"
          >
            <FileText className="w-4 h-4 flex-shrink-0" />
            <span className="hidden sm:inline">My Applications</span>
            {applicationsCount > 0 && (
              <span className="ml-1 px-2 py-1 bg-accent text-accent-foreground text-xs rounded-full font-semibold animate-bounce-subtle">
                {applicationsCount}
              </span>
            )}
          </Button>

          {user && (
            <Button
              onClick={handleLogout}
              variant="outline"
              className="gap-2 hover:bg-destructive hover:text-destructive-foreground transition-all duration-300 transform hover:scale-105 bg-transparent text-sm sm:text-base"
            >
              <LogOut className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
