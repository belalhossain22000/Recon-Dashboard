import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface SSLData {
  issuer: string
  subject: string
  validFrom: string
  validTo: string
  algorithm: string
  fingerprint: string
  hstsEnabled: boolean
  certTransparency: boolean
}

export default function SSLCertificatePanel({ data }: { data: SSLData }) {
  return (
    <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
      <CardHeader>
        <CardTitle className="text-primary">SSL Certificate</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-muted-foreground font-mono">$ Issuer</p>
            <p className="font-mono text-primary">{data.issuer}</p>
          </div>
          <Badge className="bg-primary/20 text-primary border-primary/50">VALID</Badge>
        </div>
        <div className="border-t border-primary/20 pt-3">
          <p className="text-sm text-muted-foreground font-mono">$ Subject</p>
          <p className="font-mono text-sm text-primary/80">{data.subject}</p>
        </div>
        <div className="border-t border-primary/20 pt-3 grid grid-cols-2 gap-3">
          <div>
            <p className="text-sm text-muted-foreground font-mono">$ Valid From</p>
            <p className="font-mono text-sm text-primary">{data.validFrom}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-mono">$ Valid To</p>
            <p className="font-mono text-sm text-primary">{data.validTo}</p>
          </div>
        </div>
        <div className="border-t border-primary/20 pt-3">
          <p className="text-sm text-muted-foreground font-mono">$ Algorithm</p>
          <p className="font-mono text-primary">{data.algorithm}</p>
        </div>
        <div className="border-t border-primary/20 pt-3">
          <p className="text-sm text-muted-foreground font-mono">$ Fingerprint</p>
          <p className="font-mono text-xs text-primary/70 break-all">{data.fingerprint}</p>
        </div>
        <div className="border-t border-primary/20 pt-3 flex gap-4">
          <Badge variant={data.hstsEnabled ? "default" : "outline"} className="bg-primary/20 text-primary">
            HSTS: {data.hstsEnabled ? "✓" : "✗"}
          </Badge>
          <Badge variant={data.certTransparency ? "default" : "outline"} className="bg-primary/20 text-primary">
            CT: {data.certTransparency ? "✓" : "✗"}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
