"use client"

import { useState, useMemo } from "react"
import { Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProjectCard } from "@/components/project-card"
import { projects, builders } from "@/lib/data"

export default function ProjectsPage() {
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [builderFilter, setBuilderFilter] = useState<string>("all")

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesStatus = statusFilter === "all" || project.status === statusFilter
      const matchesBuilder = builderFilter === "all" || project.builderId === builderFilter
      return matchesStatus && matchesBuilder
    })
  }, [statusFilter, builderFilter])

  const clearFilters = () => {
    setStatusFilter("all")
    setBuilderFilter("all")
  }

  const hasActiveFilters = statusFilter !== "all" || builderFilter !== "all"

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Projects on Dwarka Expressway
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Detailed analysis of residential projects including RERA status, realistic possession dates, pricing, and
              risk factors.
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Filter className="h-4 w-4" />
                <span>
                  Showing {filteredProjects.length} of {projects.length} projects
                </span>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Upcoming">Upcoming</SelectItem>
                    <SelectItem value="Ongoing">Ongoing</SelectItem>
                    <SelectItem value="Launched">Launched</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={builderFilter} onValueChange={setBuilderFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Builder" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Builders</SelectItem>
                    {builders.map((builder) => (
                      <SelectItem key={builder.id} value={builder.id}>
                        {builder.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
                    Clear filters
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {filteredProjects.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No projects match your filters.</p>
                <Button variant="link" onClick={clearFilters} className="mt-2 text-accent">
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
