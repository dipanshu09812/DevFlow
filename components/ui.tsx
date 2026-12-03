import { CSSProperties, ReactNode } from 'react';
import { ArrowUpRight, Check, ChevronDown, CircleHelp, Plus, Sparkles } from 'lucide-react';

export function LogoMark({ compact = false }: { compact?: boolean }) {
  return <div className="brand-lockup"><div className="logo-mark"><span></span><span></span></div>{!compact && <span className="brand-name">dev<span>flow</span></span>}</div>;
}

export function Avatar({ initials, color = '#8b5cf6', online = false, size = 'md' }: { initials: string; color?: string; online?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  return <span className={`avatar avatar-${size}`} style={{ '--avatar-color': color } as CSSProperties}>{initials}<span className={online ? 'online-dot' : 'online-dot hidden'} /></span>;
}

export function AvatarStack({ people, max = 4 }: { people: { initials: string; color: string }[]; max?: number }) {
  return <div className="avatar-stack">{people.slice(0, max).map((p, i) => <Avatar key={`${p.initials}-${i}`} initials={p.initials} color={p.color} size="sm" />)}{people.length > max && <span className="avatar-more">+{people.length - max}</span>}</div>;
}

export function Badge({ children, tone = 'neutral', dot = false }: { children: ReactNode; tone?: 'neutral' | 'violet' | 'cyan' | 'green' | 'amber' | 'rose' | 'blue'; dot?: boolean }) {
  return <span className={`badge badge-${tone}`}>{dot && <span className="badge-dot" />}{children}</span>;
}

export function Button({ children, variant = 'primary', size = 'md', icon, onClick, type = 'button', className = '', disabled = false }: { children: ReactNode; variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: 'sm' | 'md' | 'lg'; icon?: ReactNode; onClick?: () => void; type?: 'button' | 'submit'; className?: string; disabled?: boolean }) {
  return <button type={type} disabled={disabled} onClick={onClick} className={`button button-${variant} button-${size} ${className}`}>{icon}{children}</button>;
}

export function MetricCard({ label, value, change, detail, icon, tone = 'violet' }: { label: string; value: string; change?: string; detail?: string; icon: ReactNode; tone?: 'violet' | 'cyan' | 'amber' | 'rose' | 'green' }) {
  return <div className="metric-card card-hover"><div className="metric-top"><span className={`metric-icon metric-${tone}`}>{icon}</span>{change && <span className="metric-change">{change}</span>}</div><div className="metric-value">{value}</div><div className="metric-label">{label}</div>{detail && <div className="metric-detail">{detail}</div>}</div>;
}

export function ProgressBar({ value, color = '#8b5cf6', label, showValue = true }: { value: number; color?: string; label?: string; showValue?: boolean }) {
  return <div className="progress-wrap">{(label || showValue) && <div className="progress-meta">{label && <span>{label}</span>}{showValue && <span>{value}%</span>}</div>}<div className="progress-track"><span style={{ width: `${value}%`, background: color }} /></div></div>;
}

export function SectionHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="section-header"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2>{description && <p>{description}</p>}</div>{action && <div>{action}</div>}</div>;
}

export function SearchInput({ value, onChange, placeholder = 'Search…' }: { value: string; onChange: (value: string) => void; placeholder?: string }) {
  return <div className="search-input"><span className="search-glyph">⌕</span><input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} /><kbd>⌘ K</kbd></div>;
}

export function FilterButton({ label, active = false, onClick }: { label: string; active?: boolean; onClick?: () => void }) {
  return <button className={`filter-button ${active ? 'filter-active' : ''}`} onClick={onClick}>{label}<ChevronDown size={14} /></button>;
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="empty-state"><div className="empty-icon"><CircleHelp size={18} /></div><h3>{title}</h3><p>{description}</p>{action}</div>;
}

export function MiniBars({ values, color = '#8b5cf6' }: { values: number[]; color?: string }) {
  return <div className="mini-bars" aria-label="Weekly development activity">{values.map((v, i) => <span key={i} style={{ height: `${v}%`, background: i === values.length - 2 ? '#fff' : color }} />)}</div>;
}

export function Sparkline({ points, color = '#8b5cf6' }: { points: string; color?: string }) {
  return <svg className="sparkline" viewBox="0 0 140 42" preserveAspectRatio="none"><polyline fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={points} /></svg>;
}

export function QuickCreate({ onClick }: { onClick: () => void }) {
  return <Button size="sm" icon={<Plus size={15} />} onClick={onClick}>Create</Button>;
}

export function InsightPill({ children }: { children: ReactNode }) {
  return <span className="insight-pill"><Sparkles size={13} />{children}</span>;
}

export function LinkArrow() { return <ArrowUpRight size={15} />; }

export function CheckItem({ children }: { children: ReactNode }) { return <div className="check-item"><span><Check size={13} /></span>{children}</div>; }
