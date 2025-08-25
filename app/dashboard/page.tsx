"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Pie, PieChart, Cell } from "recharts"
import { getStats } from "@/lib/data"

export default function DashboardPage() {
  const stats = getStats()
  const trend = [
    { day: "Ma", success: 12, fail: 4 },
    { day: "Di", success: 14, fail: 5 },
    { day: "Wo", success: 10, fail: 6 },
    { day: "Do", success: 18, fail: 3 },
    { day: "Vr", success: 16, fail: 4 },
  ]
  const pie = [
    { name: "Succes", value: stats.success },
    { name: "Mislukt", value: stats.fail },
  ]
  const colors = ["#0A0A0A", "#E5E7EB"]
  return (
    <main className="container-narrow py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Succesratio</CardTitle></CardHeader>
          <CardContent>
            <div style={{height: 320}}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={pie} dataKey="value" nameKey="name" outerRadius={110} label>
                    {pie.map((_, idx) => <Cell key={idx} fill={colors[idx % colors.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Trend per dag</CardTitle></CardHeader>
          <CardContent>
            <div style={{height: 320}}>
              <ResponsiveContainer>
                <LineChart data={trend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="success" stroke="#0A0A0A" />
                  <Line type="monotone" dataKey="fail" stroke="#D1D5DB" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card><CardHeader><CardTitle>Succes</CardTitle></CardHeader><CardContent><div className="text-3xl font-semibold">{stats.success}</div></CardContent></Card>
        <Card><CardHeader><CardTitle>Mislukt</CardTitle></CardHeader><CardContent><div className="text-3xl font-semibold">{stats.fail}</div></CardContent></Card>
        <Card><CardHeader><CardTitle>Succes %</CardTitle></CardHeader><CardContent><div className="text-3xl font-semibold">{stats.rate}%</div></CardContent></Card>
      </div>
    </main>
  )
}
