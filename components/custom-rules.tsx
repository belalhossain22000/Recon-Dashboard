"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Plus } from "lucide-react"
import { useState } from "react"

interface Rule {
  id: string
  name: string
  pattern: string
  active: boolean
}

export default function CustomRules() {
  const [rules, setRules] = useState<Rule[]>([])
  const [newRule, setNewRule] = useState({ name: "", pattern: "" })

  const addRule = () => {
    if (newRule.name && newRule.pattern) {
      setRules([...rules, { id: Date.now().toString(), ...newRule, active: true }])
      setNewRule({ name: "", pattern: "" })
    }
  }

  const toggleRule = (id: string) => {
    setRules(rules.map((r) => (r.id === id ? { ...r, active: !r.active } : r)))
  }

  const deleteRule = (id: string) => {
    setRules(rules.filter((r) => r.id !== id))
  }

  return (
    <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
      <CardHeader>
        <CardTitle className="text-primary">Custom Scan Rules</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Input
            placeholder="Rule name"
            value={newRule.name}
            onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
            className="bg-input/50 border-primary/30 text-foreground placeholder:text-muted-foreground/50"
          />
          <Input
            placeholder="Regex pattern"
            value={newRule.pattern}
            onChange={(e) => setNewRule({ ...newRule, pattern: e.target.value })}
            className="bg-input/50 border-primary/30 text-foreground placeholder:text-muted-foreground/50"
          />
          <Button onClick={addRule} className="w-full bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Add Rule
          </Button>
        </div>

        {rules.length > 0 && (
          <div className="border-t border-primary/20 pt-3 space-y-2">
            {rules.map((rule) => (
              <div key={rule.id} className="border border-primary/20 rounded p-2 flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-primary text-sm">{rule.name}</p>
                  <p className="font-mono text-xs text-muted-foreground truncate">{rule.pattern}</p>
                </div>
                <div className="flex gap-1 ml-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toggleRule(rule.id)}
                    className={`text-xs ${rule.active ? "text-green-400" : "text-muted-foreground"}`}
                  >
                    {rule.active ? "✓" : "○"}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => deleteRule(rule.id)}
                    className="h-7 w-7 p-0 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
