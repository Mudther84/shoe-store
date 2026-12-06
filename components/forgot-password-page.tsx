'use client'

import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'

function Wordmark() {
  return <Link to="/" aria-label="Goodform home" className="inline-flex items-center gap-2.5 font-bold tracking-[-.06em] text-[#f4f7ff]"><span className="grid size-8 place-items-center rounded-full bg-[#3159e8] text-[15px] font-black text-white">g</span><span className="text-[22px]">goodform<span className="text-[#3159e8]">.</span></span></Link>
}

export function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  const inputClass = 'mt-2 w-full rounded-[3px] border border-[#2a3854] bg-[#111a2b] px-4 py-3.5 text-sm text-[#f4f7ff] outline-none transition placeholder:text-[#8494b1] focus:border-[#3159e8] focus:ring-2 focus:ring-[#3159e8]/10'

  return <main className="min-h-screen bg-[#080b12] text-[#f4f7ff] md:grid md:grid-cols-2">
    <section className="flex min-h-screen flex-col px-6 py-6 sm:px-10 md:px-12 lg:px-[12%]">
      <header className="flex items-center justify-between"><Wordmark /><Link to="/login" className="flex items-center gap-1.5 text-xs font-medium text-[#a7b4ca] transition hover:text-[#3159e8]"><ArrowLeft size={14} /> Back to sign in</Link></header>
      <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
        {!submitted ? <>
          <p className="text-[10px] font-bold tracking-[.18em] text-[#a7b4ca]">A FRESH START</p>
          <h1 className="mt-3 text-[40px] font-medium leading-[1.05] tracking-[-.06em]">Forgot your password?</h1>
          <p className="mt-3 text-sm leading-6 text-[#a7b4ca]">No worries. Enter the email address on your account and we&apos;ll help you get back in.</p>
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
            <label className="block text-xs font-semibold">Email address<input name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} placeholder="you@example.com" /></label>
            <button type="submit" className="flex w-full items-center justify-center gap-2 bg-[#3159e8] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2449cf]">Request reset link <ArrowRight size={15} /></button>
          </form>
        </> : <div role="status" aria-live="polite" className="rounded-lg border border-[#3159e8]/40 bg-[#152340] p-6">
          <span className="grid size-10 place-items-center rounded-full bg-[#3159e8]/20 text-[#b9c8ff]"><Check size={20} /></span>
          <h1 className="mt-5 text-2xl font-semibold tracking-[-.04em]">Request received.</h1>
          <p className="mt-3 text-sm leading-6 text-[#c1cbe0]">This front-end demo doesn&apos;t send password reset emails yet. Connect an authentication service to deliver a secure reset link to {email}.</p>
        </div>}
        <p className="mt-7 text-center text-sm text-[#a7b4ca]">Remembered it? <Link to="/login" className="font-semibold text-[#f4f7ff] underline decoration-[#526582] underline-offset-4 hover:text-[#3159e8]">Sign in</Link></p>
      </div>
      <footer className="text-[10px] tracking-[.1em] text-[#a7b4ca]">GOOD SHOES. BETTER DAYS. © GOODFORM 2026</footer>
    </section>
    <aside className="relative hidden min-h-screen overflow-hidden bg-[#111a2b] md:block"><img src="/images/editorial/shoe-editorial.png" alt="A cobalt and white sneaker in the goodform studio" className="absolute inset-0 size-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#02050c]/80 via-[#02050c]/10 to-[#02050c]/25" /><div className="absolute left-10 top-8"><Wordmark /></div><div className="absolute bottom-12 left-10 right-10 text-white lg:bottom-16 lg:left-14 lg:right-14"><p className="text-[10px] font-bold tracking-[.19em] text-white/80">A LITTLE MORE ROOM TO ROAM</p><p className="mt-3 max-w-[450px] font-serif text-[34px] italic leading-tight tracking-[-.035em] lg:text-[44px]">“The pair you reach for without even thinking.”</p><p className="mt-5 text-[10px] font-semibold tracking-[.15em] text-white/75">— THE GOODFORM WAY</p></div></aside>
  </main>
}
