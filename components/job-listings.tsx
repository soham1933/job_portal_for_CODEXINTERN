"use client"

import { MapPin, DollarSign, Calendar, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Job } from "@/types"

interface JobListingsProps {
  jobs: Job[]
  onApply: (job: Job) => void
  hasApplied: (jobId: string) => boolean
}

export default function JobListings({ jobs, onApply, hasApplied }: JobListingsProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    if (diffDays === 0) return "Today"
    if (diffDays === 1) return "Yesterday"
    return `${diffDays} days ago`
  }

  const formatSalary = (min: number, max: number) => {
    return `₹${(min / 10000).toFixed(0)}K - ₹${(max / 10000).toFixed(0)}K`
  }

  if (jobs.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h3 className="text-lg font-semibold text-foreground mb-2">No jobs found</h3>
        <p className="text-muted-foreground">Try adjusting your search filters</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {jobs.map((job, index) => (
        <div
          key={job.id}
          className="animate-slide-in bg-white rounded-lg border border-border shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {job.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{job.company}</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full">
               
                <span className="text-sm font-semibold text-accent">
                  {formatSalary(job.salary_min, job.salary_max)}
                </span>
              </div>
            </div>

            <p className="text-sm text-foreground mb-4 line-clamp-2">{job.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {job.requirements.slice(0, 3).map((req, idx) => (
                <span key={idx} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                  {req}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-border">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {formatDate(job.posted_date)}
                </div>
              </div>

              <Button
                onClick={() => onApply(job)}
                disabled={hasApplied(job.id)}
                className={`w-full sm:w-auto transition-all duration-300 transform hover:scale-105 ${
                  hasApplied(job.id)
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                }`}
              >
                {hasApplied(job.id) ? "Already Applied" : "Apply Now"}
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
