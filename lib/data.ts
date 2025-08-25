export type Conversation = {
  id: string
  agent: string
  customer: string
  date: string
  outcome: "success" | "fail"
  durationSec: number
  tags: string[]
  transcript?: string
}
export const demoConversations: Conversation[] = [
  { id: "c-1001", agent: "Sophie", customer: "ACME BV", date: "2025-08-01", outcome: "success", durationSec: 612, tags: ["sales","objection:prijs"], transcript: "Intro, behoefte, prijs, afsluiting." },
  { id: "c-1002", agent: "Milan", customer: "Pixel NV",  date: "2025-08-01", outcome: "fail",    durationSec: 321, tags: ["support","escalatie"], transcript: "Klacht over leverdatum." },
  { id: "c-1003", agent: "Jade",  customer: "Nova Care",  date: "2025-08-02", outcome: "success", durationSec: 734, tags: ["sales","demo"], transcript: "Demo gegeven, afspraak gepland." },
  { id: "c-1004", agent: "Iris",  customer: "Q-Link",     date: "2025-08-02", outcome: "fail",    durationSec: 287, tags: ["support","terugbetaling"], transcript: "Terugbetaling uitgelegd." },
  { id: "c-1005", agent: "Noah",  customer: "Bright BV",  date: "2025-08-03", outcome: "success", durationSec: 455, tags: ["sales","follow-up"], transcript: "Afspraak bevestigd." },
]
const memory: Record<string, any> = {}
export function getStoredThumbs() { return memory["thumbs"] ?? {} }
export function saveThumb(conversationId: string, up: boolean) {
  const cur = getStoredThumbs(); cur[conversationId] = up ? 1 : -1; memory["thumbs"] = cur; return cur
}
export function getStats() {
  const thumbs = getStoredThumbs()
  let success = 0, fail = 0
  for (const c of demoConversations) {
    const voted = thumbs[c.id]
    const outcome = voted ? (voted > 0 ? "success" : "fail") : c.outcome
    if (outcome === "success") success++; else fail++;
  }
  const total = success + fail
  const rate = total ? Math.round((success/total)*100) : 0
  return { success, fail, total, rate }
}
export function toCSV(rows: any[], headers?: string[]) {
  if (!rows || rows.length === 0) return ""
  const keys = headers ?? Object.keys(rows[0])
  const escape = (s: any) => {
    const str = String(s ?? "")
    if (/[",\n]/.test(str)) return '"' + str.replace(/"/g, '""') + '"'
    return str
  }
  const head = keys.join(",")
  const body = rows.map(r => keys.map(k => escape(r[k])).join(",")).join("\n")
  return head + "\n" + body + "\n"
}
