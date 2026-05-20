import { useState } from "react"
import { motion } from "framer-motion"

const pingTests = [
  { cmd: "ping 192.168.1.1", label: "Gateway Ping", lines: ["PING 192.168.1.1 (192.168.1.1): 56 data bytes","64 bytes from 192.168.1.1: icmp_seq=0 ttl=64 time=1.2 ms","64 bytes from 192.168.1.1: icmp_seq=1 ttl=64 time=0.9 ms","64 bytes from 192.168.1.1: icmp_seq=2 ttl=64 time=1.1 ms","--- 192.168.1.1 ping statistics ---","3 packets transmitted, 3 received, 0% packet loss"] },
  { cmd: "ping google.com", label: "Internet Ping", lines: ["PING google.com (142.250.185.46): 56 data bytes","64 bytes from 142.250.185.46: icmp_seq=0 ttl=118 time=14.3 ms","64 bytes from 142.250.185.46: icmp_seq=1 ttl=118 time=13.8 ms","64 bytes from 142.250.185.46: icmp_seq=2 ttl=118 time=14.1 ms","--- google.com ping statistics ---","3 packets transmitted, 3 received, 0% packet loss"] },
]

function PingTerminal({ test, index }) {
  const [lines, setLines] = useState([])
  const [started, setStarted] = useState(false)
  const run = () => { if (started) return; setStarted(true); test.lines.forEach((line, i) => setTimeout(() => setLines((p) => [...p, line]), i * 280)) }
  const done = lines.length === test.lines.length
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.15 }}
      style={{ background: "#1c1c1c", border: "1px solid #333", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ background: "#1e1e1e", padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #2a2a2a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ display: "flex", gap: 5 }}>
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57" }} />
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e" }} />
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840" }} />
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#555" }}>{test.label}</span>
        </div>
        {done ? (
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, padding: "3px 8px", borderRadius: 4, background: "#1a2e1a", border: "1px solid #2a3a2a", color: "#4ade80" }}>SUCCESS</span>
        ) : (
          <button onClick={run} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, padding: "5px 12px", borderRadius: 4, background: "#2a2a2a", border: "1px solid #333", color: "#888", cursor: "pointer" }}>Run</button>
        )}
      </div>
      <div style={{ padding: "16px 18px", background: "#141414", minHeight: 160 }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#666", marginBottom: 10 }}>$ {test.cmd}</div>
        {lines.map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }}
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, lineHeight: 1.8, color: line.includes("0% packet loss") ? "#4ade80" : line.includes("statistics") ? "#555" : line.includes("bytes from") ? "#aaa" : "#666" }}>
            {line}
          </motion.div>
        ))}
        {started && !done && <span style={{ display: "inline-block", width: 8, height: 13, background: "#444", animation: "blink 1s step-end infinite" }} />}
      </div>
    </motion.div>
  )
}

const statusItems = [
  { label: "Internet Connection", status: "Connected", icon: "🌐" },
  { label: "DHCP Lease", status: "Active", icon: "⊡" },
  { label: "DNS Resolution", status: "Working", icon: "◈" },
  { label: "NAT Masquerade", status: "Enabled", icon: "⬡" },
]

export default function Testing() {
  return (
    <section id="testing" style={{ background: "#242424", padding: "64px 48px", borderBottom: "1px solid #2a2a2a" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <div style={{ width: 32, height: 2, background: "#444", borderRadius: 2 }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#666", letterSpacing: "0.1em", textTransform: "uppercase" }}>Testing</span>
          </div>
          <h2 style={{ fontWeight: 700, fontSize: 26, color: "#e8e8e8", marginBottom: 12 }}>Connectivity Tests</h2>
          <p style={{ fontSize: 14, color: "#888", lineHeight: 1.8 }}>Click Run on each terminal to simulate ping tests.</p>
        </motion.div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: 16, marginBottom: 20 }}>
          {pingTests.map((t, i) => <PingTerminal key={t.cmd} test={t} index={i} />)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 20 }}>
          {statusItems.map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              style={{ background: "#2a2a2a", border: "1px solid #333", borderRadius: 10, padding: "22px 20px", textAlign: "center" }}>
              <div style={{ fontSize: 24, marginBottom: 12 }}>{item.icon}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80" }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#4ade80" }}>{item.status}</span>
              </div>
              <div style={{ fontSize: 12, color: "#666", lineHeight: 1.5 }}>{item.label}</div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: "#1c1c1c", border: "1px solid #333", borderRadius: 10, overflow: "hidden" }}>
          <div style={{ padding: "14px 24px", borderBottom: "1px solid #2a2a2a", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#666", letterSpacing: "0.08em" }}>DHCP LEASE TABLE</span>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #2a2a2a" }}>
                  {["IP Address", "MAC Address", "Hostname", "Expires", "Status"].map((h) => (
                    <th key={h} style={{ padding: "12px 24px", textAlign: "left", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { ip: "192.168.10.10", mac: "AA:BB:CC:DD:EE:01", host: "WIN11-PC1", exp: "23h 45m" },
                  { ip: "192.168.10.11", mac: "AA:BB:CC:DD:EE:02", host: "WIN11-PC2", exp: "23h 12m" },
                  { ip: "192.168.10.12", mac: "AA:BB:CC:DD:EE:03", host: "WIN11-PC3", exp: "22h 58m" },
                ].map((row) => (
                  <tr key={row.ip} style={{ borderBottom: "1px solid #222" }}>
                    <td style={{ padding: "14px 24px", fontFamily: "'JetBrains Mono', monospace", color: "#bbb", fontSize: 13 }}>{row.ip}</td>
                    <td style={{ padding: "14px 24px", fontFamily: "'JetBrains Mono', monospace", color: "#555", fontSize: 12 }}>{row.mac}</td>
                    <td style={{ padding: "14px 24px", color: "#888", fontSize: 13 }}>{row.host}</td>
                    <td style={{ padding: "14px 24px", fontFamily: "'JetBrains Mono', monospace", color: "#555", fontSize: 12 }}>{row.exp}</td>
                    <td style={{ padding: "14px 24px" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 5, background: "#1a2e1a", border: "1px solid #2a3a2a", color: "#4ade80", fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#4ade80" }} />Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
