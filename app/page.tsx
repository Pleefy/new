import Link from "next/link"
import { Button } from "@/components/ui/button"
export default function Home() {
  const links = [
    ["Dashboard", "/dashboard"],
    ["Gesprekken", "/conversations"],
    ["Rapportages", "/reports"],
    ["Onboarding", "/onboarding"],
    ["Integraties", "/integrations"],
    ["Instellingen", "/settings"],
  ]
  return (
    <main className="container-narrow py-10">
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">Pleefy</h1>
        <Link href="/onboarding"><Button variant="outline">Start onboarding</Button></Link>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {links.map(([label, href]) => (
          <Link key={href} href={href}>
            <div className="card p-6 hover:shadow-lg transition">
              <div className="text-lg font-medium">{label}</div>
              <div className="text-neutral-500 text-sm mt-1">{href}</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
