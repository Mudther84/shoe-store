'use client'

import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react'

type AuthMode = 'login' | 'register'

function Wordmark() {
  return <Link to="/" aria-label="goodform home" className="inline-flex items-center gap-2.5 font-bold tracking-[-.06em] text-[#f4f7ff]"><span className="grid size-8 place-items-center rounded-full bg-[#3159e8] text-[15px] font-black text-white">g</span><span className="text-[22px]">goodform<span className="text-[#3159e8]">.</span></span></Link>
}

export function AuthPage({ mode }: { mode: AuthMode }) {
  const isRegister = mode === 'register'
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [notice, setNotice] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    if (isRegister && formData.get('password') !== formData.get('confirmPassword')) {
      setNotice('Those passwords do not match. Please check them and try again.')
      return
    }
    setNotice(isRegister
      ? 'Front-end preview only — account creation is not connected yet.'
      : 'Front-end preview only — sign-in is not connected yet.')
  }

  const inputClass = 'mt-2 w-full rounded-[3px] border border-[#2a3854] bg-[#111a2b] px-4 py-3.5 text-sm text-[#f4f7ff] outline-none transition placeholder:text-[#8494b1] focus:border-[#3159e8] focus:ring-2 focus:ring-[#3159e8]/10'

  return <main className="min-h-screen bg-[#080b12] text-[#f4f7ff] md:grid md:grid-cols-2">
    <section className="flex min-h-screen flex-col px-6 py-6 sm:px-10 md:px-12 lg:px-[12%]">
      <header className="flex items-center justify-between"><Wordmark /><Link to="/" className="flex items-center gap-1.5 text-xs font-medium text-[#a7b4ca] transition hover:text-[#3159e8]"><ArrowLeft size={14} /> Back to shop</Link></header>
      <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
        <p className="text-[10px] font-bold tracking-[.18em] text-[#a7b4ca]">{isRegister ? 'A GOOD FIT STARTS HERE' : 'GOOD TO SEE YOU AGAIN'}</p>
        <h1 className="mt-3 text-[40px] font-medium leading-[1.05] tracking-[-.06em]">{isRegister ? 'Make yourself at home.' : 'Welcome back.'}</h1>
        <p className="mt-3 text-sm leading-6 text-[#a7b4ca]">{isRegister ? 'Create an account for easier checkouts and a little more goodform.' : 'Sign in to pick up right where you left off.'}</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {isRegister && <label className="block text-xs font-semibold">Your name<input name="name" autoComplete="name" required maxLength={80} className={inputClass} placeholder="The name your friends use" /></label>}
          <label className="block text-xs font-semibold">Email address<input name="email" type="email" autoComplete="email" required className={inputClass} placeholder="you@example.com" /></label>
          <label className="block text-xs font-semibold">Password<span className="relative mt-2 block"><input name="password" type={passwordVisible ? 'text' : 'password'} autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={8} required className={`${inputClass} mt-0 pr-12`} placeholder={isRegister ? 'At least 8 characters' : 'Your password'} /><button type="button" onClick={() => setPasswordVisible((visible) => !visible)} aria-label={passwordVisible ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#a7b4ca] hover:text-[#f4f7ff]">{passwordVisible ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
          {isRegister && <label className="block text-xs font-semibold">Confirm password<input name="confirmPassword" type={passwordVisible ? 'text' : 'password'} autoComplete="new-password" minLength={8} required className={inputClass} placeholder="One more time" /></label>}
          {!isRegister && <div className="flex items-center justify-between gap-3"><label className="flex items-center gap-2 text-xs text-[#a7b4ca]"><input type="checkbox" className="size-4 accent-[#3159e8]" /> Keep me signed in</label><Link to="/forgot-password" className="text-xs text-[#a7b4ca] underline-offset-4 hover:text-[#3159e8] hover:underline">Forgot password?</Link></div>}
          <button type="submit" className="flex w-full items-center justify-center gap-2 bg-[#3159e8] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2449cf]">{isRegister ? 'Create account' : 'Sign in'} <ArrowRight size={15} /></button>
          {notice && <p role="status" className="border border-[#3159e8]/50 bg-[#152340] px-4 py-3 text-xs leading-5 text-[#cbd8ff]">{notice}</p>}
        </form>
        <p className="mt-7 text-center text-sm text-[#a7b4ca]">{isRegister ? 'Already have an account?' : 'New around here?'}{' '}<Link to={isRegister ? '/login' : '/register'} className="font-semibold text-[#f4f7ff] underline decoration-[#526582] underline-offset-4 hover:text-[#3159e8]">{isRegister ? 'Sign in' : 'Create an account'}</Link></p>
        <p className="mt-7 text-center text-[10px] leading-5 text-[#a7b4ca]">By continuing, you agree to be kind to your feet. Our Terms and Privacy Policy will be available when accounts are connected.</p>
      </div>
      <footer className="text-[10px] tracking-[.1em] text-[#a7b4ca]">GOOD SHOES. BETTER DAYS. © GOODFORM 2026</footer>
    </section>
    <aside className="relative hidden min-h-screen overflow-hidden bg-[#111a2b] md:block"><img src="/images/editorial/shoe-editorial.png" alt="A cobalt and white sneaker in the goodform studio" className="absolute inset-0 size-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#02050c]/80 via-[#02050c]/10 to-[#02050c]/25" /><div className="absolute left-10 top-8"><Wordmark /></div><div className="absolute bottom-12 left-10 right-10 text-white lg:bottom-16 lg:left-14 lg:right-14"><p className="text-[10px] font-bold tracking-[.19em] text-white/80">A LITTLE MORE ROOM TO ROAM</p><p className="mt-3 max-w-[450px] font-serif text-[34px] italic leading-tight tracking-[-.035em] lg:text-[44px]">“The pair you reach for without even thinking.”</p><p className="mt-5 text-[10px] font-semibold tracking-[.15em] text-white/75">— THE GOODFORM WAY</p></div></aside>
  </main>
}
