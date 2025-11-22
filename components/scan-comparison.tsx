"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

export default function ScanComparison() {
  const [scan1, setScan1] = useState("")
  const [scan2, setScan2] = useState("")
  const [differences, setDifferences] = useState<any>(null)

  const handleCompare = () => {
    if (scan1 && scan2) {
      setDifferences({
        newSubdomains: 3,
        removedSubdomains: 1,
        newPorts: 1,
        changedTech: 2,
      })
    }
  }

  return (
    <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
      <CardHeader>
        <CardTitle className="text-primary">Scan Comparison</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Select value={scan1} onValueChange={setScan1}>
            <SelectTrigger className="border-primary/30 bg-input/50">
              <SelectValue placeholder="Scan 1" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="scan-1">2024-12-01</SelectItem>
              <SelectItem value="scan-2">2024-11-28</SelectItem>
            </SelectContent>
          </Select>
          <Select value={scan2} onValueChange={setScan2}>
            <SelectTrigger className="border-primary/30 bg-input/50">
              <SelectValue placeholder="Scan 2" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="scan-3">2024-11-25</SelectItem>
              <SelectItem value="scan-4">2024-11-20</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleCompare} className="w-full bg-primary hover:bg-primary/90">
          Compare Scans
        </Button>

        {differences && (
          <div className="border-t border-primary/20 pt-3 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div className="border border-green-500/30 rounded p-2">
                <p className="text-xs text-muted-foreground font-mono">New Subdomains</p>
                <p className="text-lg font-bold text-green-400">+{differences.newSubdomains}</p>
              </div>
              <div className="border border-red-500/30 rounded p-2">
                <p className="text-xs text-muted-foreground font-mono">Removed</p>
                <p className="text-lg font-bold text-red-400">-{differences.removedSubdomains}</p>
              </div>
              <div className="border border-primary/30 rounded p-2">
                <p className="text-xs text-muted-foreground font-mono">New Ports</p>
                <p className="text-lg font-bold text-primary">+{differences.newPorts}</p>
              </div>
              <div className="border border-yellow-500/30 rounded p-2">
                <p className="text-xs text-muted-foreground font-mono">Tech Changes</p>
                <p className="text-lg font-bold text-yellow-400">{differences.changedTech}</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
