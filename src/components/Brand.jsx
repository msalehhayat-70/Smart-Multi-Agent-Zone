import { ShieldCheck } from 'lucide-react'

export default function Brand({ compact = false }) {
  return (
    <div className="brand">
      <div className="brand-mark"><ShieldCheck size={22} strokeWidth={2.2} /></div>
      {!compact && <div className="brand-copy">
        <strong>SMART<span>ZONE</span></strong>
        <small>MULTI-AGENT CIVIC SERVICES</small>
      </div>}
    </div>
  )
}
