"use client"

interface TerminalPanelProps {
  logs: string[]
  domain: string
}

export default function TerminalPanel({ logs, domain }: TerminalPanelProps) {
  return (
    <div className="border border-primary/40 rounded-lg p-4 bg-gradient-to-br from-card/80 via-card/60 to-card/40 backdrop-blur-sm text-primary font-mono h-96 overflow-y-auto space-y-1 shadow-lg shadow-primary/20">
      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-primary/30">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-destructive" />
          <div className="w-2 h-2 rounded-full bg-accent" />
          <div className="w-2 h-2 rounded-full bg-primary" />
        </div>
        <p className="text-xs text-muted-foreground">SCAN_TERMINAL_v2.1.0</p>
      </div>

      {domain && (
        <>
          <p className="text-primary/80">$ subfinder -d {domain}</p>
          <p className="text-primary/80">$ nmap -T4 -Pn -sV {domain}</p>
          <p className="text-primary/80">$ nuclei -t cves/ -u {domain}</p>
          <p className="text-primary/80">$ whois {domain}</p>
          <p className="mt-4 text-accent animate-pulse">{">"} Starting reconnaissance scan...</p>
        </>
      )}
      {logs.length > 0 && (
        <div className="mt-4 border-t border-primary/30 pt-4">
          {logs.map((log, i) => (
            <p key={i} className="text-primary/70 text-xs">
              {log}
            </p>
          ))}
        </div>
      )}
      {!domain && <p className="text-muted-foreground text-sm">$ Enter a domain and start a scan to see logs</p>}
    </div>
  )
}
