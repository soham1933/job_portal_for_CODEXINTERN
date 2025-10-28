"use client"

import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="animate-slide-in">
      <div className="bg-white rounded-lg border border-border shadow-sm p-4">
        <label className="block text-sm font-semibold text-foreground mb-3">Search Jobs</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Job title, company, location..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="pl-10 pr-10 h-10 bg-input border-border focus:ring-2 focus:ring-primary"
          />
          {value && (
            <button
              onClick={() => onChange("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
