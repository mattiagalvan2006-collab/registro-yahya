const SB_URL = 'https://ylkouvllrjryrkzlvknr.supabase.co'
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlsa291dmxscmpyeXJremx2a25yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUwMjY4MjQsImV4cCI6MjA5MDYwMjgyNH0.K-4YZdk7O7w0T5RrVEHE7lvoF23vG87RETxyCVO2l68'

const HEADERS = {
  'apikey': SB_KEY,
  'Authorization': `Bearer ${SB_KEY}`,
  'Content-Type': 'application/json',
}

export async function sbGet(id) {
  const r = await fetch(`${SB_URL}/rest/v1/registro?id=eq.${id}&select=data`, { headers: HEADERS })
  const j = await r.json()
  return j && j[0] ? j[0].data : null
}

export async function sbSet(id, data) {
  await fetch(`${SB_URL}/rest/v1/registro?id=eq.${id}`, {
    method: 'PATCH',
    headers: { ...HEADERS, 'Prefer': 'return=minimal' },
    body: JSON.stringify({ data, updated_at: new Date().toISOString() }),
  })
}
