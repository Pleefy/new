"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function OnboardingPage() {
  const [form, setForm] = useState({ doel: "", doelgroep: "", usp: "", bezwaren: "" })
  const [submitted, setSubmitted] = useState(false)
  const update = (k: string) => (e: any) => setForm({ ...form, [k]: e.target.value })
  return (
    <main className="container-narrow py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Onboarding</h1>
      <Card>
        <CardHeader>
          <CardTitle>Basisinformatie</CardTitle>
          <CardDescription>Vertel Pleefy wat jullie doelen zijn, doelgroep en unieke punten.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <label className="grid gap-2"><span>Hoofddoel</span><Input value={form.doel} onChange={update("doel")} placeholder="Demo-afspraak boeken" /></label>
          <label className="grid gap-2"><span>Doelgroep</span><Input value={form.doelgroep} onChange={update("doelgroep")} placeholder="SaaS scale-ups NL" /></label>
          <label className="grid gap-2"><span>USP's</span><Input value={form.usp} onChange={update("usp")} placeholder="Snel, veilig, ROI in 30 dagen" /></label>
          <label className="grid gap-2"><span>Top 3 Bezwaren</span><Input value={form.bezwaren} onChange={update("bezwaren")} placeholder="Prijs, contractduur, integratie" /></label>
          <Button onClick={()=>setSubmitted(true)}>Opslaan</Button>
          {submitted && <div className="text-emerald-600">Opgeslagen (demo).</div>}
        </CardContent>
      </Card>
    </main>
  )
}
