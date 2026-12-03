'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, Github, Info, Mail, ShieldCheck } from 'lucide-react';
import { Button, LogoMark } from './ui';

export function AuthPage({ mode = 'login' }: { mode?: 'login' | 'register' | 'forgot' }) {
  const isRegister = mode === 'register';
  const isForgot = mode === 'forgot';
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const title = isForgot ? 'Reset your password' : isRegister ? 'Create your workspace' : 'Welcome back';
  const description = isForgot ? 'Enter your email and we will send a secure reset link.' : isRegister ? 'Start with a focused workspace for the work your team is already doing.' : 'Pick up where you left off. Your next best move is already visible.';

  const form = isForgot ? (
    <div className="field"><label>Email address</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></div>
  ) : (
    <>
      {isRegister && <div className="field"><label>Full name</label><input placeholder="Dipanshu Varshney" /></div>}
      <div className="field"><label>Work email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></div>
      <div className="field"><label>Password</label><input type="password" placeholder="At least 8 characters" /></div>
      {isRegister && <div className="field"><label>Workspace name</label><input placeholder="Acme engineering" /></div>}
    </>
  );

  return <main className="auth-page">
    <section className="auth-side">
      <Link href="/" aria-label="Back to DevFlow"><LogoMark /></Link>
      <div className="auth-side-copy"><span className="hero-kicker"><span className="pulse" />A calmer way to ship</span><h1>Your code. Your team. <span style={{ color: '#a78bfa' }}>Your workflow.</span></h1><p>DevFlow brings repositories, issues, project health, and the people behind the work into one intentional workspace.</p><div className="auth-signal"><div className="auth-signal-top"><span className="pulse" /><strong>Workspace health</strong><span style={{ marginLeft: 'auto', color: '#86efac', fontFamily: 'DM Mono' }}>82 / 100</span></div><div className="auth-signal-line"><span /></div></div></div>
      <div className="auth-side-foot">DEVFLOW / ACCESS LAYER / 2026</div>
    </section>
    <section className="auth-form-wrap">
      <div className="auth-form">
        <Link href="/" className="button button-ghost button-sm" style={{ paddingLeft: 0 }}><ArrowLeft size={14} /> Back to home</Link>
        <h2>{title}</h2><p>{description}</p>
        <div className="auth-form-card">
          {submitted ? <div className="empty-state" style={{ padding: '25px 8px', border: 0, background: 'transparent' }}><div className="empty-icon"><Mail size={17} /></div><h3>{isForgot ? 'Check your inbox' : 'You’re on your way'}</h3><p>{isForgot ? `A reset link is ready for ${email || 'your email address'}.` : 'Your account flow is ready. Continue into the workspace preview.'}</p><Link href="/dashboard" className="button button-primary button-md">Open workspace</Link></div> : <>
            {!isForgot && <><div className="oauth-row"><button className="oauth-button" onClick={() => setSubmitted(true)}><Github size={14} /> GitHub</button><button className="oauth-button" onClick={() => setSubmitted(true)}><span style={{ fontWeight: 800, color: '#ea4335' }}>G</span> Google</button></div><div className="form-divider">or continue with email</div></>}
            {form}
            {!isRegister && !isForgot && <div className="field-help"><span><ShieldCheck size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />Secure session</span><Link href="/forgot-password">Forgot password?</Link></div>}
            <Button className="form-submit" size="md" onClick={() => setSubmitted(true)}>{isForgot ? 'Send reset link' : isRegister ? 'Create workspace' : 'Log in to DevFlow'}</Button>
            <div className="demo-note"><Info size={14} />This preview uses a safe demo handoff. Connect Supabase Auth and OAuth providers through the environment contract before production.</div>
          </>}
        </div>
        <p className="form-note">{isForgot ? 'Remembered your password? ' : isRegister ? 'Already have an account? ' : 'New to DevFlow? '}<Link href={isForgot || isRegister ? '/login' : '/register'}>{isForgot || isRegister ? 'Log in' : 'Create an account'}</Link></p>
      </div>
    </section>
  </main>;
}
