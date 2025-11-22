"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Loader2, Moon, Sun, Terminal } from "lucide-react"
import { useScanLogs } from "@/hooks/use-scan-logs"
import StatsChart from "@/components/stats-chart"
import TerminalPanel from "@/components/terminal-panel"
import WhoisPanel from "@/components/whois-panel"
import SSLCertificatePanel from "@/components/ssl-certificate-panel"
import HTTPHeadersPanel from "@/components/http-headers-panel"
import ThreatIntelligencePanel from "@/components/threat-intelligence-panel"
import GeolocationCard from "@/components/geolocation-card"
import ScanHistory from "@/components/scan-history"
import CustomRules from "@/components/custom-rules"
import ScanComparison from "@/components/scan-comparison"
import ExportOptions from "@/components/export-options"

export default function ReconDashboard() {
  const [domain, setDomain] = useState("")
  const [loading, setLoading] = useState(false)
  const [scanResults, setScanResults] = useState<{
    subdomains: string[]
    dns: Record<string, string>
    ports: { port: number; status: string }[]
    tech: string[]
    whois?: any
    ssl?: any
    httpHeaders?: any
    cves?: any
    reputation?: any
    portCVEs?: any
    geolocation?: any
  }>({
    subdomains: [],
    dns: {},
    ports: [],
    tech: [],
  })
  const [isDark, setIsDark] = useState(false)
  const logs = useScanLogs()

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  const runScan = async () => {
    if (!domain) return
    setLoading(true)

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: domain }),
      })

      const data = await response.json()

      // Parse the response and populate scan results
      setScanResults({
        subdomains: data.subdomains || [],
        dns: data.dns || {},
        ports: data.ports || [],
        tech: data.tech || [],
        whois: data.whois,
        ssl: data.ssl,
        httpHeaders: data.httpHeaders,
        cves: data.cves,
        reputation: data.reputation,
        portCVEs: data.portCVEs,
        geolocation: data.geolocation,
      })
    } catch (error) {
      console.error("Scan error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`min-h-screen transition-colors ${isDark ? "dark" : ""}`}>
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center mb-8 border-b border-primary/30 pb-4">
          <div className="flex items-center gap-3">
            <Terminal className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
              RECON
            </h1>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsDark(!isDark)}
            className="rounded-full border-primary/50 hover:bg-primary/10 hover:border-primary"
          >
            {isDark ? <Sun className="h-5 w-5 text-primary" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>

        <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
          <CardContent className="p-4">
            <div className="flex gap-4 items-center">
              <Input
                placeholder="Enter target domain (e.g., example.com)"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && runScan()}
                className="flex-1 bg-input/50 border-primary/30 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:shadow-lg focus:shadow-primary/40"
              />
              <Button
                onClick={runScan}
                disabled={loading || !domain}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50 disabled:opacity-50 disabled:shadow-none"
              >
                {loading ? <Loader2 className="animate-spin" /> : "START SCAN"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
          <CardContent className="pt-6">
            <StatsChart
              subdomains={scanResults.subdomains.length}
              ports={scanResults.ports.length}
              tech={scanResults.tech.length}
            />
          </CardContent>
        </Card>

        <Tabs defaultValue="subdomains" className="w-full">
          <TabsList className="grid grid-cols-8 mb-4 bg-card/50 border border-primary/30 p-1 overflow-x-auto">
            <TabsTrigger
              value="subdomains"
              className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              Subdomains ({scanResults.subdomains.length})
            </TabsTrigger>
            <TabsTrigger
              value="dns"
              className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              DNS
            </TabsTrigger>
            <TabsTrigger
              value="ports"
              className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              Ports ({scanResults.ports.length})
            </TabsTrigger>
            <TabsTrigger
              value="tech"
              className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              Tech Stack
            </TabsTrigger>
            <TabsTrigger
              value="logs"
              className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              Logs
            </TabsTrigger>
            <TabsTrigger
              value="whois"
              className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              WHOIS
            </TabsTrigger>
            <TabsTrigger
              value="ssl"
              className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              SSL
            </TabsTrigger>
            <TabsTrigger
              value="headers"
              className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              Headers
            </TabsTrigger>
            <TabsTrigger
              value="threats"
              className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
            >
              Threats
            </TabsTrigger>
          </TabsList>

          <TabsContent value="subdomains">
            <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
              <CardContent className="pt-6">
                {scanResults.subdomains.length > 0 ? (
                  <div className="space-y-2">
                    {scanResults.subdomains.map((sub, i) => (
                      <p
                        key={i}
                        className="font-mono text-sm text-primary/80 hover:text-primary transition-colors pl-2 border-l border-primary/20 hover:border-primary/50"
                      >
                        {sub}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">$ Run a scan to discover subdomains</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dns">
            <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
              <CardContent className="pt-6">
                {Object.keys(scanResults.dns).length > 0 ? (
                  <div className="space-y-2">
                    {Object.entries(scanResults.dns).map(([key, value]) => (
                      <div key={key} className="border-b border-primary/20 pb-2 last:border-0">
                        <p className="font-mono text-sm font-semibold text-primary">{key}</p>
                        <p className="font-mono text-sm text-foreground/70">{String(value)}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">$ DNS records will appear here</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ports">
            <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
              <CardContent className="pt-6">
                {scanResults.ports.length > 0 ? (
                  <div className="space-y-2">
                    {scanResults.ports.map((port, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center border-b border-primary/20 pb-2 last:border-0"
                      >
                        <p className="font-mono font-semibold text-primary">:{port.port}</p>
                        <span
                          className={`text-sm px-3 py-1 rounded font-mono border ${
                            port.status === "open"
                              ? "bg-primary/20 text-primary border-primary/50"
                              : "bg-muted/20 text-muted-foreground border-muted/50"
                          }`}
                        >
                          {port.status.toUpperCase()}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">$ Port scan results will appear here</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tech">
            <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
              <CardContent className="pt-6">
                {scanResults.tech.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {scanResults.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-primary/20 text-primary rounded border border-primary/50 text-sm font-mono font-medium hover:bg-primary/30 hover:shadow-lg hover:shadow-primary/30 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">$ Detected technologies will appear here</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="logs">
            <TerminalPanel logs={logs} domain={domain} />
          </TabsContent>

          <TabsContent value="whois">{scanResults.whois && <WhoisPanel data={scanResults.whois} />}</TabsContent>

          <TabsContent value="ssl">{scanResults.ssl && <SSLCertificatePanel data={scanResults.ssl} />}</TabsContent>

          <TabsContent value="headers">
            {scanResults.httpHeaders && <HTTPHeadersPanel data={scanResults.httpHeaders} />}
          </TabsContent>

          <TabsContent value="threats">
            {scanResults.cves && (
              <ThreatIntelligencePanel
                data={{
                  cves: scanResults.cves,
                  reputation: scanResults.reputation,
                  portCVEs: scanResults.portCVEs,
                }}
              />
            )}
          </TabsContent>
        </Tabs>

        {/* Advanced Features Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {scanResults.geolocation && <GeolocationCard data={scanResults.geolocation} />}
          <ScanHistory />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CustomRules />
          <ScanComparison />
        </div>

        {/* Export Options */}
        {Object.keys(scanResults.dns).length > 0 && <ExportOptions data={scanResults} filename={domain} />}
      </div>
    </div>
  )
}
