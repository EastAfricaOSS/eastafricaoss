import { useEffect, useState } from 'react'

const items = [
  {
    no: '01',
    title: 'Rooted in the region',
    image: '/open.webp',
    imageAlt: 'EastAfricaOSS community in the region',
    width: 642,
    height: 350,
    text: 'EastAfricaOSS brings together developers, students, designers and security practitioners from Uganda, Kenya, Tanzania and beyond. The talent to build world-class software already lives here. What it needs is a community that connects it.'
  },
  {
    no: '02',
    title: 'Why we exist',
    image: '/open1.webp',
    imageAlt: 'People learning and supporting each other',
    width: 638,
    height: 480,
    text: 'Many capable people never take their first step into open source because they lack a mentor, a clear starting point or a network. We remove those barriers by pairing newcomers with experienced contributors, running practical sessions and keeping our doors open to every skill level.'
  },
  {
    no: '03',
    title: 'What we build together',
    image: '/open2.webp',
    imageAlt: 'Community members building open source projects together',
    width: 547,
    height: 365,
    text: 'Our members create open and secure software for real needs, from education and health to finance and public services. Every project follows good security practice from its first commit, and every contributor is supported until their first pull request is merged.'
  }
]

const pattern = {
  backgroundImage:
    'linear-gradient(135deg, rgba(201,138,69,.18) 25%, transparent 25%), linear-gradient(225deg, rgba(201,138,69,.18) 25%, transparent 25%)',
  backgroundSize: '48px 48px'
}

export default function WhatIs() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeItem = items[activeIndex]

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % items.length)
    }, 7000)

    return () => window.clearTimeout(timer)
  }, [activeIndex])

  function showSlide(index) {
    setActiveIndex((index + items.length) % items.length)
  }

  return (
    <section className="relative overflow-hidden" aria-label="About EastAfricaOSS">
      <div className="pointer-events-none absolute inset-0 opacity-40" style={pattern} />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-ochre/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-10 mt-0 text-4xl font-bold leading-tight text-cream md:text-5xl">
            Open source, built from{' '}
            <span className="bg-gradient-to-r from-ochre to-ochre-light bg-clip-text text-transparent">
              East Africa
            </span>
          </h2>

          <div className="rounded-xl border border-ochre bg-panel p-5 shadow-lg shadow-black/30 sm:p-6">
            <div className="flex items-center justify-between font-mono text-sm text-ochre-light">
              <span>{activeItem.no}</span>
              <span>{String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
            </div>
            <h3 className="mt-4 text-2xl font-bold text-cream">{activeItem.title}</h3>
            <p className="mt-3 leading-7 text-muted">{activeItem.text}</p>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => showSlide(activeIndex - 1)}
                  aria-label="Previous slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ochre/60 text-xl text-cream transition-colors hover:bg-ochre"
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  onClick={() => showSlide(activeIndex + 1)}
                  aria-label="Next slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ochre/60 text-xl text-cream transition-colors hover:bg-ochre"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
              <div className="flex items-center gap-2" aria-label="Choose a slide">
                {items.map((item, index) => (
                  <button
                    key={item.no}
                    type="button"
                    onClick={() => showSlide(index)}
                    aria-label={`Show slide ${index + 1}: ${item.title}`}
                    aria-current={activeIndex === index ? 'step' : undefined}
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === index ? 'w-7 bg-ochre-light' : 'w-2 bg-muted/50 hover:bg-muted'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {['Open', 'Secure', 'Together'].map((w) => (
              <span
                key={w}
                className="rounded-full border border-ochre/60 px-4 py-1 font-mono text-sm text-ochre-light"
              >
                {w}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-ochre" />
          <div className="relative overflow-hidden rounded-2xl bg-panel">
            <img
              key={activeItem.image}
              src={activeItem.image}
              alt={activeItem.imageAlt}
              width={activeItem.width}
              height={activeItem.height}
              loading="lazy"
              decoding="async"
              className="h-[360px] w-full object-cover transition-opacity duration-500 sm:h-[460px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <p className="text-2xl font-bold text-cream">{activeItem.title}</p>
              <p className="mt-1 font-mono text-sm text-ochre-light">
                Uganda · Kenya · Tanzania · and growing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}