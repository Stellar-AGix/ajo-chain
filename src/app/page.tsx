'use client'
import { useState } from 'react'

const members = [
  { name: 'Ngozi A.', round: 1, status: 'received', amount: 5000 },
  { name: 'Emeka B.', round: 2, status: 'received', amount: 5000 },
  { name: 'Fatima C.', round: 3, status: 'current', amount: 5000 },
  { name: 'Bola D.', round: 4, status: 'upcoming', amount: 5000 },
  { name: 'Chidi E.', round: 5, status: 'upcoming', amount: 5000 },
  { name: 'Amara F.', round: 6, status: 'upcoming', amount: 5000 },
]

const statusColor = { received: '#10b981', current: '#f59e0b', upcoming: '#374151' }
const statusLabel = { received: 'Received', current: 'This Month', upcoming: 'Upcoming' }

export default function Home() {
  const [contribution] = useState(833)
  const [myRound] = useState(3)

  return (
    <div style={{ minHeight: '100vh', background: '#0d1117' }}>
      <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #21262d' }}>
        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }}>Ajo<span style={{ color: '#10b981' }}>Chain</span></div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ background: '#161b22', border: '1px solid #21262d', borderRadius: 8, padding: '8px 14px', fontSize: 13, color: '#8b949e' }}>Testnet</div>
          <button style={{ background: '#10b981', border: 'none', borderRadius: 8, padding: '8px 18px', color: '#fff', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Connect</button>
        </div>
      </nav>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '50px 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.1, marginBottom: 12 }}>Community<br /><span style={{ color: '#10b981' }}>Savings Pool</span></h1>
          <p style={{ color: '#8b949e', fontSize: 16 }}>Transparent, trustless rotating savings — powered by Stellar.</p>
        </div>

        {/* Pool Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
          {[
            { label: 'Pool Size', val: '$30,000', sub: 'USDC total' },
            { label: 'Monthly Payout', val: '$5,000', sub: 'per member' },
            { label: 'Your Contribution', val: `$${contribution}`, sub: 'per month' },
            { label: 'Your Round', val: `#${myRound}`, sub: 'Fatima C.' },
          ].map(s => (
            <div key={s.label} style={{ background: '#161b22', border: '1px solid #21262d', borderRadius: 14, padding: 20 }}>
              <div style={{ fontSize: 12, color: '#8b949e', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.label}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: '#e6edf3' }}>{s.val}</div>
              <div style={{ fontSize: 12, color: '#30a46c', marginTop: 4 }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Progress Ring visual */}
        <div style={{ background: '#161b22', border: '1px solid #21262d', borderRadius: 20, padding: 32, marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>Cycle Progress</h2>
            <span style={{ fontSize: 13, color: '#8b949e' }}>Round 3 of 6 · Month 3</span>
          </div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
            {members.map((m, i) => (
              <div key={m.name} style={{ flex: 1, position: 'relative' }}>
                <div style={{ height: 8, borderRadius: 4, background: (statusColor as any)[m.status], opacity: m.status === 'upcoming' ? 0.25 : 1 }} />
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {members.map(m => (
              <div key={m.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', background: m.status === 'current' ? '#1a2615' : '#0d1117', borderRadius: 12, border: `1px solid ${m.status === 'current' ? '#166534' : '#21262d'}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: (statusColor as any)[m.status] + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: (statusColor as any)[m.status] }}>{m.round}</div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{m.name}</div>
                    <div style={{ fontSize: 12, color: '#8b949e' }}>Month {m.round}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700 }}>${m.amount.toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: (statusColor as any)[m.status], fontWeight: 600 }}>{(statusLabel as any)[m.status]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <button style={{ background: '#10b981', border: 'none', borderRadius: 14, padding: '18px', fontSize: 16, fontWeight: 700, color: '#fff', cursor: 'pointer', fontFamily: 'inherit' }}>
            Pay Monthly Contribution
          </button>
          <button style={{ background: '#161b22', border: '1px solid #21262d', borderRadius: 14, padding: '18px', fontSize: 16, fontWeight: 600, color: '#e6edf3', cursor: 'pointer', fontFamily: 'inherit' }}>
            + Invite Member
          </button>
        </div>
      </div>
    </div>
  )
}
