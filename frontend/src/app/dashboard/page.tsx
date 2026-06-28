import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle2, AlertCircle, Clock, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">Recruiter Dashboard</h2>
        <div className="bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium border border-emerald-500/20">
          Agent Status: Online & Monitoring
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
            <TargetIcon className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">+2 since last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Actions</CardTitle>
            <AlertCircle className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-400">7</div>
            <p className="text-xs text-muted-foreground">Require human approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time-to-Hire</CardTitle>
            <Clock className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18 days</div>
            <p className="text-xs text-muted-foreground">-4 days vs industry avg</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Placement Rate</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">+5% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recommended Actions (Human-in-the-Loop)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { job: "Senior Python Engineer", action: "Expand search radius to 50 miles", reason: "Local talent pool exhausted. Confidence: 94%", type: "warning" },
                { job: "Product Manager", action: "Schedule interview with Sarah J.", reason: "High flight risk candidate. 98% match.", type: "urgent" },
                { job: "DevOps Architect", action: "Increase max salary to $160k", reason: "Market benchmark indicates current offer is 15% below median.", type: "info" }
              ].map((rec, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="space-y-1">
                    <p className="font-medium text-white">{rec.job}</p>
                    <p className="text-sm text-gray-400">{rec.action}</p>
                    <p className="text-xs text-gray-500">{rec.reason}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded hover:bg-emerald-500/30 text-sm transition-colors">Approve</button>
                    <button className="px-3 py-1 bg-rose-500/20 text-rose-400 rounded hover:bg-rose-500/30 text-sm transition-colors">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Active Jobs AI Pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {["Full Stack Developer", "Data Scientist", "UI/UX Designer", "Cloud Engineer"].map((job, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{job}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-emerald-400">Sourced</span>
                    <ArrowRight className="w-3 h-3 text-gray-600" />
                    <span className="text-xs text-blue-400">Screening</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function TargetIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  )
}
