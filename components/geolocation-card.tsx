import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin } from "lucide-react"

interface GeolocationData {
  ip: string
  country: string
  region: string
  city: string
  latitude: number
  longitude: number
  timezone: string
}

export default function GeolocationCard({ data }: { data: GeolocationData }) {
  return (
    <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
      <CardHeader>
        <CardTitle className="text-primary flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Geolocation
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="text-sm text-muted-foreground font-mono">$ IP Address</p>
          <p className="font-mono text-primary">{data.ip}</p>
        </div>
        <div className="border-t border-primary/20 pt-3">
          <p className="text-sm text-muted-foreground font-mono">$ Location</p>
          <p className="font-mono text-primary">
            {data.city}, {data.region}, {data.country}
          </p>
        </div>
        <div className="border-t border-primary/20 pt-3 grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-muted-foreground font-mono">$ Latitude</p>
            <p className="font-mono text-sm text-primary">{data.latitude.toFixed(4)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-mono">$ Longitude</p>
            <p className="font-mono text-sm text-primary">{data.longitude.toFixed(4)}</p>
          </div>
        </div>
        <div className="border-t border-primary/20 pt-3">
          <p className="text-sm text-muted-foreground font-mono">$ Timezone</p>
          <p className="font-mono text-primary">{data.timezone}</p>
        </div>
      </CardContent>
    </Card>
  )
}
