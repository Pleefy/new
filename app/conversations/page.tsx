"use client"
import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table"
import { demoConversations, saveThumb } from "@/lib/data"

export default function ConversationsPage() {
  const [q, setQ] = useState("")
  const data = useMemo(() => {
    return demoConversations.filter(c => {
      const blob = (c.agent + " " + c.customer + " " + c.tags.join(" ")).toLowerCase()
      return blob.includes(q.toLowerCase())
    })
  }, [q])

  return (
    <main className="container-narrow py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Gesprekken</h1>
      <Card>
        <CardHeader><CardTitle>Zoeken</CardTitle></CardHeader>
        <CardContent className="flex gap-3">
          <Input placeholder="Zoek op agent, klant of tag..." value={q} onChange={e=>setQ(e.target.value)} />
          <Button variant="outline" onClick={()=>setQ("")}>Reset</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Overzicht</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>ID</TH><TH>Agent</TH><TH>Klant</TH><TH>Datum</TH><TH>Duur</TH><TH>Outcome</TH><TH>Duim</TH>
              </TR>
            </THead>
            <TBody>
              {data.map(row => (
                <TR key={row.id}>
                  <TD>{row.id}</TD>
                  <TD>{row.agent}</TD>
                  <TD>{row.customer}</TD>
                  <TD>{row.date}</TD>
                  <TD>{Math.round(row.durationSec/60)}m</TD>
                  <TD className={row.outcome==="success" ? "text-emerald-600" : "text-rose-600"}>{row.outcome}</TD>
                  <TD className="space-x-2">
                    <Button size="sm" onClick={()=>saveThumb(row.id, true)}>👍</Button>
                    <Button size="sm" variant="outline" onClick={()=>saveThumb(row.id, false)}>👎</Button>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  )
}
