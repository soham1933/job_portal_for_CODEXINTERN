"use client"

import { Trash2, MapPin, DollarSign, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Application } from "@/types"

interface ApplicationsListProps {
  applications: Application[]
  onDelete: (applicationId: string) => void
}

export default function ApplicationsList({ applications, onDelete }: ApplicationsListProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatSalary = (min: number, max: number) => {
    return `$${(min / 1000).toFixed(0)}K - $${(max / 1000).toFixed(0)}K`
  }

  if (applications.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Trash2 className="w-6 h-6 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No applications yet</h3>
        <p className="text-muted-foreground">Start applying to jobs to see them here</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground mb-6 animate-fade-in">
        My Applications ({applications.length})
      </h2>

      {applications.map((app, index) => {
        const job = app.jobs
        if (!job) return null

        return (
          <div
            key={app.id}
            className="animate-slide-in bg-white rounded-lg border border-border shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">{job.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{job.company}</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full">
                  <DollarSign className="w-4 h-4 text-accent" />
                  <span className="text-sm font-semibold text-accent">
                    {formatSalary(job.salary_min, job.salary_max)}
                  </span>
                </div>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 mb-4">
                <p className="text-sm text-foreground mb-2">
                  <span className="font-semibold">Applied by:</span> {app.full_name}
                </p>
                <p className="text-sm text-foreground mb-2">
                  <span className="font-semibold">Email:</span> {app.email}
                </p>
                <p className="text-sm text-foreground">
                  <span className="font-semibold">Phone:</span> {app.phone}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-border">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(app.applied_date)}
                  </div>
                </div>

                <Button
                  onClick={() => onDelete(app.id)}
                  variant="outline"
                  className="w-full sm:w-auto gap-2 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all duration-300 transform hover:scale-105"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
