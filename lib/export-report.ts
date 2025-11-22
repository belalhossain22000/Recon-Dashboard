export function exportPDF(scanResult: string) {
  // Create a simple text-based PDF export
  const element = document.createElement("a")
  const file = new Blob([scanResult], { type: "text/plain" })
  element.href = URL.createObjectURL(file)
  element.download = `scan-report-${new Date().toISOString().split("T")[0]}.txt`
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
}
