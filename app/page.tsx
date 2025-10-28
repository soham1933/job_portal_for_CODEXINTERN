"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import JobListings from "@/components/job-listings"
import SearchBar from "@/components/search-bar"
import SalaryFilter from "@/components/salary-filter"
import ApplicationModal from "@/components/application-modal"
import ApplicationsList from "@/components/applications-list"
import { createClient } from "@/lib/client"
import type { Job, Application } from "@/types"
import type { User } from "@supabase/supabase-js" // ✅ Added import

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const [salaryRange, setSalaryRange] = useState<[number, number]>([80000, 180000])
  const [applications, setApplications] = useState<Application[]>([])
  const [jobs, setJobs] = useState<Job[]>([])
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [showApplicationModal, setShowApplicationModal] = useState(false)
  const [showApplicationsList, setShowApplicationsList] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [user, setUser] = useState<User | null>(null) // ✅ Replaced any with Supabase User
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
    }
    checkAuth()
  }, [supabase])

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setIsLoading(true)
        const params = new URLSearchParams()
        params.append("minSalary", salaryRange[0].toString())
        params.append("maxSalary", salaryRange[1].toString())
        if (searchQuery) {
          params.append("search", searchQuery)
        }

        const response = await fetch(`/api/jobs?${params}`)
        if (!response.ok) throw new Error("Failed to fetch jobs")
        const data = await response.json()
        setJobs(data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch jobs")
        setJobs([])
      } finally {
        setIsLoading(false)
      }
    }

    const timer = setTimeout(fetchJobs, 300)
    return () => clearTimeout(timer)
  }, [searchQuery, salaryRange])

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await fetch("/api/applications")
        if (response.status === 401) {
          setApplications([])
          return
        }
        if (!response.ok) throw new Error("Failed to fetch applications")
        const data = await response.json()
        setApplications(data)
      } catch (err) {
        console.error("Failed to fetch applications:", err)
        setApplications([])
      }
    }

    if (user) {
      fetchApplications()
    }
  }, [user])

  const handleApplyJob = (job: Job) => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    setSelectedJob(job)
    setShowApplicationModal(true)
  }

  const handleSubmitApplication = async (data: {
    fullName: string
    email: string
    phone: string
    resume: string
  }) => {
    if (selectedJob) {
      try {
        const response = await fetch("/api/applications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            jobId: selectedJob.id,
            ...data,
          }),
        })

        if (!response.ok) {
          const error = await response.json()
          throw new Error(error.error || "Failed to submit application")
        }

        const newApplication = await response.json()
        setApplications([...applications, newApplication])
        setShowApplicationModal(false)
        setSelectedJob(null)
      } catch (err) {
        alert(err instanceof Error ? err.message : "Failed to submit application")
      }
    }
  }

  const handleDeleteApplication = async (applicationId: string) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete application")

      setApplications(applications.filter((app) => app.id !== applicationId))
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete application")
    }
  }

  const hasApplied = (jobId: string) => {
    return applications.some((app) => app.job_id === jobId)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <Header
        applicationsCount={applications.length}
        onViewApplications={() => setShowApplicationsList(!showApplicationsList)}
      />

      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-4 sm:space-y-6">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
              <SalaryFilter value={salaryRange} onChange={setSalaryRange} />
            </div>
          </aside>

          <div className="lg:col-span-3">
            {showApplicationsList ? (
              <ApplicationsList applications={applications} onDelete={handleDeleteApplication} />
            ) : isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="mt-4 text-muted-foreground">Loading jobs...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-destructive">{error}</p>
              </div>
            ) : (
              <JobListings jobs={jobs} onApply={handleApplyJob} hasApplied={hasApplied} />
            )}
          </div>
        </div>
      </div>

      {showApplicationModal && selectedJob && (
        <ApplicationModal
          job={selectedJob}
          onSubmit={handleSubmitApplication}
          onClose={() => {
            setShowApplicationModal(false)
            setSelectedJob(null)
          }}
        />
      )}
    </main>
  )
}
