import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
export default function SettingsPage() {
  return (
    <main className="container-narrow py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Instellingen</h1>
      <Card>
        <CardHeader><CardTitle>Algemeen</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <label className="grid gap-2"><span>Bedrijfsnaam</span><Input placeholder="Pleefy BV" /></label>
          <label className="grid gap-2"><span>Support e-mail</span><Input placeholder="support@pleefy.com" /></label>
        </CardContent>
      </Card>
    </main>
  )
}
