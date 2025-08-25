import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function IntegrationsPage() {
  return (
    <main className="container-narrow py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Integraties</h1>
      <Card>
        <CardHeader><CardTitle>CRM Widget</CardTitle><CardDescription>Koppel Pleefy in je CRM (HubSpot, Salesforce, Pipedrive).</CardDescription></CardHeader>
        <CardContent className="flex gap-3">
          <Button>HubSpot</Button>
          <Button variant="outline">Salesforce</Button>
          <Button variant="outline">Pipedrive</Button>
        </CardContent>
      </Card>
    </main>
  )
}
