import { useMemo, useState } from 'react'

const testimonials = [
  {
    name: 'Mia Collins',
    title: 'Transformation Success',
    preview: 'Performance Lab helped me go from plateau to peak performance in 12 weeks.',
    review:
      'I made strength gains, improved mobility, and finally felt confident with my training plan. The coaching is detailed, motivating, and results-driven.',
  },
  {
    name: 'Noah Rivera',
    title: 'Consultant Confidence',
    preview: 'The gym environment and coaching support made every session feel elite.',
    review:
      'The team pushed me hard but kept everything tailored to my needs. I improved my overall athleticism and performance metrics faster than I expected.',
  },
  {
    name: 'Jade Morgan',
    title: 'Peak Performance',
    preview: 'The atmosphere is premium, intense, and welcoming all at once.',
    review:
      'From the first workout to recovery planning, every detail feels crafted for serious growth. The results speak for themselves.',
  },
]

export function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeTestimonial = useMemo(() => testimonials[activeIndex], [activeIndex])

  return (
    <section id="testimonials" className="space-y-8 py-16">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-ember">Testimonials</p>
        <h2 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Real athletes, real progress</h2>
      </div>
      <div className="flex flex-col gap-5">
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`min-w-[18rem] shrink-0 rounded-[2rem] border p-6 text-left transition duration-300 ${
                index === activeIndex
                  ? 'border-ember bg-ember/10 shadow-[0_0_40px_rgba(255,111,97,0.18)]'
                  : 'border-slate-800 bg-slate-950/80 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white shadow-inner">
                  {item.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </span>
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-glow">{item.title}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300">{item.preview}</p>
            </button>
          ))}
        </div>

        <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-glow backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-ember">Full Review</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">{activeTestimonial.title}</h3>
          <p className="mt-4 text-base leading-8 text-glow">{activeTestimonial.review}</p>
        </div>
      </div>
    </section>
  )
}
