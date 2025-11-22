import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface HeadersData {
  [key: string]: string
}

export default function HTTPHeadersPanel({ data }: { data: HeadersData }) {
  return (
    <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
      <CardHeader>
        <CardTitle className="text-primary">HTTP Security Headers</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {Object.entries(data).map(([key, value]) => (
            <div key={key} className="border-b border-primary/20 pb-3 last:border-0">
              <p className="text-xs text-muted-foreground font-mono uppercase tracking-wide">$ {key}</p>
              <p className="font-mono text-sm text-primary break-all">{value}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
