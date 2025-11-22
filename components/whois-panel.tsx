import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface RegistrantInfo {
  name: string
  email: string
  phone: string
  country: string
  address: string
  city: string
  state: string
  postalCode: string
}

interface WhoisData {
  registrar: string
  registrationDate: string
  expirationDate: string
  registrant: RegistrantInfo | string
  nameservers: string[]
}

export default function WhoisPanel({ data }: { data: WhoisData }) {
  const isRegistrantObject = typeof data.registrant === "object"

  return (
    <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
      <CardHeader>
        <CardTitle className="text-primary">WHOIS Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="text-sm text-muted-foreground font-mono">$ Registrar</p>
          <p className="font-mono text-primary">{data.registrar}</p>
        </div>
        <div className="border-t border-primary/20 pt-3">
          <p className="text-sm text-muted-foreground font-mono">$ Registered</p>
          <p className="font-mono text-primary">{data.registrationDate}</p>
        </div>
        <div className="border-t border-primary/20 pt-3">
          <p className="text-sm text-muted-foreground font-mono">$ Expires</p>
          <p className="font-mono text-primary">{data.expirationDate}</p>
        </div>

        <div className="border-t border-primary/20 pt-3">
          <p className="text-sm text-muted-foreground font-mono mb-3">$ Registrant Information</p>
          {isRegistrantObject ? (
            <div className="space-y-2 ml-4 border-l border-primary/30 pl-3">
              <div>
                <p className="text-xs text-muted-foreground font-mono">Name</p>
                <p className="font-mono text-primary/90 text-sm">{(data.registrant as RegistrantInfo).name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono">Email</p>
                <p className="font-mono text-primary/90 text-sm">{(data.registrant as RegistrantInfo).email}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono">Phone</p>
                <p className="font-mono text-primary/90 text-sm">{(data.registrant as RegistrantInfo).phone}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono">Address</p>
                <p className="font-mono text-primary/90 text-sm">{(data.registrant as RegistrantInfo).address}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono">City, State</p>
                <p className="font-mono text-primary/90 text-sm">
                  {(data.registrant as RegistrantInfo).city}, {(data.registrant as RegistrantInfo).state}{" "}
                  {(data.registrant as RegistrantInfo).postalCode}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono">Country</p>
                <p className="font-mono text-primary/90 text-sm">{(data.registrant as RegistrantInfo).country}</p>
              </div>
            </div>
          ) : (
            <p className="font-mono text-primary">{data.registrant}</p>
          )}
        </div>

        <div className="border-t border-primary/20 pt-3">
          <p className="text-sm text-muted-foreground font-mono">$ Name Servers</p>
          <div className="space-y-1">
            {data.nameservers.map((ns, i) => (
              <p key={i} className="font-mono text-sm text-primary/80">
                {ns}
              </p>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
