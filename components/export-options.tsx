"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download } from "lucide-react"
import { exportJSON, exportCSV, exportXML } from "@/lib/export-multi-format"

interface ExportOptionsProps {
  data: any
  filename?: string
}

export default function ExportOptions({ data, filename = "recon-report" }: ExportOptionsProps) {
  const handleExport = (format: "json" | "csv" | "xml" | "pdf") => {
    switch (format) {
      case "json":
        exportJSON(data, filename)
        break
      case "csv":
        exportCSV(data, filename)
        break
      case "xml":
        exportXML(data, filename)
        break
      case "pdf":
        // Existing PDF export
        break
    }
  }

  return (
    <Card className="border-primary/40 bg-card/50 backdrop-blur-sm shadow-lg shadow-primary/20">
      <CardHeader>
        <CardTitle className="text-primary">Export Formats</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2">
        <Button
          onClick={() => handleExport("json")}
          className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50"
        >
          <Download className="h-4 w-4 mr-2" />
          JSON
        </Button>
        <Button
          onClick={() => handleExport("csv")}
          className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50"
        >
          <Download className="h-4 w-4 mr-2" />
          CSV
        </Button>
        <Button
          onClick={() => handleExport("xml")}
          className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50"
        >
          <Download className="h-4 w-4 mr-2" />
          XML
        </Button>
        <Button onClick={() => handleExport("pdf")} className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Download className="h-4 w-4 mr-2" />
          PDF
        </Button>
      </CardContent>
    </Card>
  )
}
