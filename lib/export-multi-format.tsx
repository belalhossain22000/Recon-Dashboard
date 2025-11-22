export function exportJSON(data: any, filename: string) {
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: "application/json" })
  downloadFile(blob, `${filename}.json`)
}

export function exportCSV(data: any, filename: string) {
  let csv = ""

  if (Array.isArray(data)) {
    const headers = Object.keys(data[0])
    csv = headers.join(",") + "\n"
    data.forEach((row) => {
      csv += headers.map((h) => `"${row[h]}"`).join(",") + "\n"
    })
  } else {
    csv = Object.entries(data)
      .map(([key, value]) => `${key},${JSON.stringify(value)}`)
      .join("\n")
  }

  const blob = new Blob([csv], { type: "text/csv" })
  downloadFile(blob, `${filename}.csv`)
}

export function exportXML(data: any, filename: string) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += "<scan>\n"

  const buildXML = (obj: any, indent: string): string => {
    let result = ""
    Object.entries(obj).forEach(([key, value]) => {
      if (typeof value === "object" && !Array.isArray(value)) {
        result += `${indent}<${key}>\n`
        result += buildXML(value, indent + "  ")
        result += `${indent}</${key}>\n`
      } else if (Array.isArray(value)) {
        value.forEach((item) => {
          result += `${indent}<${key}>${item}</${key}>\n`
        })
      } else {
        result += `${indent}<${key}>${value}</${key}>\n`
      }
    })
    return result
  }

  xml += buildXML(data, "  ")
  xml += "</scan>"

  const blob = new Blob([xml], { type: "text/xml" })
  downloadFile(blob, `${filename}.xml`)
}

export function downloadFile(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
