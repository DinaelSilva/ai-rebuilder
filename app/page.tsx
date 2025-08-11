// app/page.tsx
'use client'

import { useEffect, useState } from 'react'

type Project = { id: string; name: string; created_at: string }

export default function Home() {
  const [items, setItems] = useState<Project[]>([])
  const [name, setName] = useState('Meu Projeto')

  async function load() {
    const res = await fetch('/api/projects', { cache: 'no-store' })
    const data = await res.json()
    setItems(data)
  }

  async function add(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    })
    if (res.ok) {
      setName('')
      load()
    } else {
      alert('Erro ao criar')
    }
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <main className="mx-auto max-w-2xl p-6 grid gap-6">
      <h1 className="text-2xl font-bold">Projetos</h1>

      <form onSubmit={add} className="flex gap-2">
        <input
          className="border rounded p-2 flex-1"
          placeholder="Nome do projeto"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="rounded bg-black text-white px-4 py-2">
          Criar
        </button>
      </form>

      <ul className="grid gap-2">
        {items.map((p) => (
          <li key={p.id} className="border rounded p-3 flex items-center justify-between">
            <div>
              <p className="font-medium">{p.name}</p>
              <p className="text-xs text-gray-500">{new Date(p.created_at).toLocaleString()}</p>
            </div>
            <span className="text-xs text-gray-500 font-mono">{p.id.slice(0,8)}…</span>
          </li>
        ))}
        {!items.length && (
          <p className="text-sm text-gray-500">Nenhum projeto ainda. Crie o primeiro acima.</p>
        )}
      </ul>
    </main>
  )
}
