export interface Job {
  id: string
  title: string
  company: string
  location: string
  salary_min: number
  salary_max: number
  description: string
  requirements: string[]
  posted_date: string
  created_at: string
}

export interface Application {
  id: string
  job_id: string
  user_id: string
  full_name: string
  email: string
  phone: string
  resume: string
  applied_date: string
  created_at: string
  jobs?: Job
}
