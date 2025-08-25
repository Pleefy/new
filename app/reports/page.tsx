"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table"
import { demoConversations, getStoredThumbs, toCSV } from "@/lib/data"

export default function ReportsPage() {
  const [csvUrl, setCsvUrl] = useState<string|undefined>(undefined)
  const thumbs = getStoredThumbs()
  const rows = demoConversations.map(c => ({
    id: c.id, agent: c.agent, customer: c.customer, date: c.date, durationSec: c.durationSec,
    outcome: (thumbs[c.id] ? (thumbs[c.id] > 0 ? "success" : "fail") : c.outcome)
  }))
  const handleExport = () => {
    const csv = toCSV(rows)
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    setCsvUrl(url)
  }
  return (
    <main className="container-narrow py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Rapportages</h1>
      <Card>
        <CardHeader><CardTitle>Conversie-overzicht</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TR><TH>ID</TH><TH>Agent</TH><TH>Klant</TH><TH>Datum</TH><TH>Duur (sec)</TH><TH>Outcome</TH></TR>
            </THead>
            <TBody>
              {rows.map(r => (
                <TR key={r.id}>
                  <TD>{r.id}</TD><TD>{r.agent}</TD><TD>{r.customer}</TD><TD>{r.date}</TD><TD>{r.durationSec}</TD><TD>{r.outcome}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
          <div className="mt-4 flex gap-3">
            <Button onClick={handleExport}>Exporteer CSV</Button>
            {csvUrl && <a className="underline" href={csvUrl} download="pleefy_report.csv">Download CSV</a>}
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
