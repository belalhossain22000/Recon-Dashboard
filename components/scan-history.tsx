"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, Copy } from "lucide-react"
import { useState, useEffect } from "react"

interface HistoryItem {
  id: string
  target: string
  timestamp: number
  tags: string[]
}

export default function ScanHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([])

  useEffect(() => {
    // Load from localStorage
    const stored = localStorage.getItem("scanHistory")
    if (stored) {
      setHistory(JSON.parse(stored))
    }
  }, [])

  const handleDelete = (id: string) => {
    const updated = history.filter((h) => h.id !== id)
    setHistory(updated)
    localStorage.setItem("scanHistory", JSON.stringify(updated))
  }

  const handleCopy = (target: string) => {
    navigator.clipboard.writeText(target)
  }

  return (
    <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
      <CardHeader>
        <CardTitle className="text-primary">Scan History</CardTitle>
      </CardHeader>
      <CardContent>
        {history.length === 0 ? (
          <p className="text-muted-foreground font-mono text-sm">$ No scans yet</p>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {history.map((item) => (
              <div key={item.id} className="border border-primary/20 rounded p-3 hover:bg-primary/5 transition">
                <div className="flex justify-between items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-primary truncate">{item.target}</p>
                    <p className="text-xs text-muted-foreground font-mono">
                      {new Date(item.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleCopy(item.target)}
                      className="h-8 w-8 p-0 text-primary hover:bg-primary/10"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(item.id)}
                      className="h-8 w-8 p-0 text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
