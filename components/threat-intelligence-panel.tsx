import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ThreatData {
  cves: { id: string; tech: string; severity: string; score: number }[]
  reputation: {
    ipReputation: number
    domainReputation: number
    malwareDetected: boolean
    phishingRisk: string
    spamScore: number
  }
  portCVEs: Record<string, string[]>
}

export default function ThreatIntelligencePanel({ data }: { data: ThreatData }) {
  const getSeverityColor = (severity: string) => {
    switch (severity.toUpperCase()) {
      case "CRITICAL":
        return "bg-red-500/20 text-red-400 border-red-500/50"
      case "HIGH":
        return "bg-orange-500/20 text-orange-400 border-orange-500/50"
      case "MEDIUM":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
      case "LOW":
        return "bg-green-500/20 text-green-400 border-green-500/50"
      default:
        return "bg-primary/20 text-primary border-primary/50"
    }
  }

  return (
    <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
      <CardHeader>
        <CardTitle className="text-primary">Threat Intelligence</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Reputation Scores */}
        <div>
          <p className="text-sm text-muted-foreground font-mono mb-3">$ Reputation Scores</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-mono text-sm">IP Reputation</span>
              <span className="text-primary font-bold">{data.reputation.ipReputation}%</span>
            </div>
            <div className="w-full bg-muted/30 rounded h-2 overflow-hidden border border-primary/20">
              <div className="h-full bg-primary/60" style={{ width: `${data.reputation.ipReputation}%` }}></div>
            </div>
          </div>
          <div className="space-y-2 mt-3">
            <div className="flex justify-between items-center">
              <span className="font-mono text-sm">Domain Reputation</span>
              <span className="text-primary font-bold">{data.reputation.domainReputation}%</span>
            </div>
            <div className="w-full bg-muted/30 rounded h-2 overflow-hidden border border-primary/20">
              <div className="h-full bg-primary/60" style={{ width: `${data.reputation.domainReputation}%` }}></div>
            </div>
          </div>
        </div>

        {/* Malware Detection */}
        <div className="border-t border-primary/20 pt-3">
          <p className="text-sm text-muted-foreground font-mono mb-2">$ Malware Detection</p>
          <Badge
            className={`${
              data.reputation.malwareDetected
                ? "bg-red-500/20 text-red-400 border-red-500/50"
                : "bg-green-500/20 text-green-400 border-green-500/50"
            }`}
          >
            {data.reputation.malwareDetected ? "⚠ DETECTED" : "✓ CLEAR"}
          </Badge>
        </div>

        {/* CVEs */}
        {data.cves.length > 0 && (
          <div className="border-t border-primary/20 pt-3">
            <p className="text-sm text-muted-foreground font-mono mb-2">$ CVEs Found</p>
            <div className="space-y-2">
              {data.cves.map((cve) => (
                <div key={cve.id} className="border border-primary/20 rounded p-2 text-xs">
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-mono text-primary">{cve.id}</span>
                    <Badge className={getSeverityColor(cve.severity)}>{cve.severity}</Badge>
                  </div>
                  <p className="text-muted-foreground mt-1">
                    {cve.tech} | CVSS: {cve.score}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
