import { useMemo } from 'react'

const quotes = [
  'The greatest wealth is health. — Virgil',
  'Strength does not come from winning. — Arnold Schwarzenegger',
  'Your body can stand almost anything. It is your mind that you need to convince. — A.P.J. Abdul Kalam',
  'Success is what comes after you stop making excuses.',
  'The only impossible journey is the one you never begin.',
  'Push yourself, because no one else is going to do it for you.',
  'Great things never come from comfort zones.',
  'Dream bigger. Do bigger.',
]

export function MotivationalQuoteCard() {
  const dailyQuote = useMemo(() => {
    const today = new Date().getDate()
    return quotes[today % quotes.length]
  }, [])

  return (
    <div className="rounded-[2rem] border border-ember/30 bg-gradient-to-br from-ember/15 to-slate-950/80 p-8 shadow-[0_0_40px_rgba(255,111,97,0.12)] backdrop-blur-xl">
      <p className="text-sm uppercase tracking-[0.3em] text-ember">Daily motivation</p>
      <p className="mt-4 text-2xl font-semibold leading-8 text-white italic">"{dailyQuote}"</p>
    </div>
  )
}
