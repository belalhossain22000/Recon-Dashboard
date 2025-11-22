"use client"

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"
import { Card, CardContent } from "@/components/ui/card"

interface StatsChartProps {
  subdomains: number
  ports: number
  tech: number
}

export default function StatsChart({ subdomains, ports, tech }: StatsChartProps) {
  const data = [
    { name: "Subdomains", value: subdomains },
    { name: "Open Ports", value: ports },
    { name: "Technologies", value: tech },
  ]

  return (
    <Card className="border-0 bg-transparent">
      <CardContent className="pt-0">
        <h3 className="text-sm font-mono font-semibold mb-4 text-primary/80">$ SCAN_OVERVIEW</h3>
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(102 204 204 / 0.1)" />
              <XAxis dataKey="name" stroke="rgb(102 204 204 / 0.4)" style={{ fontSize: "12px" }} />
              <YAxis stroke="rgb(102 204 204 / 0.4)" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgb(20 28 42 / 0.9)",
                  border: "1px solid rgb(102 204 204 / 0.5)",
                  borderRadius: "4px",
                }}
                labelStyle={{ color: "rgb(102 204 204)" }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="rgb(102 204 204)"
                strokeWidth={3}
                dot={{ fill: "rgb(102 204 204)", r: 5 }}
                isAnimationActive={true}
                animationDuration={800}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
