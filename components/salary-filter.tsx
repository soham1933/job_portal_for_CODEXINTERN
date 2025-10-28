"use client"

import type React from "react"

import { DollarSign } from "lucide-react"

interface SalaryFilterProps {
  value: [number, number]
  onChange: (value: [number, number]) => void
}

export default function SalaryFilter({ value, onChange }: SalaryFilterProps) {
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMin = Math.min(Number(e.target.value), value[1])
    onChange([newMin, value[1]])
  }

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = Math.max(Number(e.target.value), value[0])
    onChange([value[0], newMax])
  }

  const formatSalary = (salary: number) => {
    return `₹${(salary / 10000).toFixed(0)}K`
  }

  return (
    <div className="animate-slide-in" style={{ animationDelay: "0.1s" }}>
      <div className="bg-white rounded-lg border border-border shadow-sm p-4">
        <div className="flex items-center gap-2 mb-4">
          
          <label className="text-sm font-semibold text-foreground">Salary Range</label>
        </div>

        <div className="space-y-4">
          {/* Range Display */}
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-primary">{formatSalary(value[0])}</span>
              <span className="text-xs text-muted-foreground">to</span>
              <span className="text-sm font-semibold text-secondary">{formatSalary(value[1])}</span>
            </div>
          </div>

          {/* Min Slider */}
          <div>
            <label className="text-xs text-muted-foreground block mb-2">Minimum</label>
            <input
              type="range"
              min="50000"
              max="200000"
              step="5000"
              value={value[0]}
              onChange={handleMinChange}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          {/* Max Slider */}
          <div>
            <label className="text-xs text-muted-foreground block mb-2">Maximum</label>
            <input
              type="range"
              min="50000"
              max="200000"
              step="5000"
              value={value[1]}
              onChange={handleMaxChange}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-secondary"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
