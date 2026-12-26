import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function formatCount(value, decimals) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

// Builds the start state and tween for one [data-anim] block.
function makePlan(el) {
  const type = el.dataset.anim || 'up'
  const delay = Number(el.dataset.delay || 0)
  const plan = { el, targets: el, from: {}, vars: {}, count: null, done: false }

  if (type === 'stagger') {
    plan.targets = el.children
    plan.from = { y: 36, opacity: 0 }
    plan.vars = { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: 'power3.out', delay }
  } else if (type === 'chars') {
    const chars = el.querySelectorAll('.anim-char')
    plan.targets = chars.length ? chars : [el]
    plan.from = { yPercent: 115, opacity: 0, rotate: 3 }
    plan.vars = {
      yPercent: 0,
      opacity: 1,
      rotate: 0,
      duration: 1,
      stagger: 0.016,
      ease: 'power4.out',
      delay,
    }
  } else if (type === 'fade') {
    plan.from = { opacity: 0 }
    plan.vars = { opacity: 1, duration: 1, ease: 'power2.out', delay }
  } else if (type === 'mask') {
    plan.from = { clipPath: 'inset(0 0 100% 0)' }
    plan.vars = { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power4.out', delay }
  } else if (type === 'line') {
    plan.from = { scaleX: 0, transformOrigin: 'left center' }
    plan.vars = { scaleX: 1, duration: 1.1, ease: 'power3.inOut', delay }
  } else if (type === 'scale') {
    plan.from = { scale: 0.94, opacity: 0 }
    plan.vars = { scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out', delay }
  } else if (type === 'count') {
    const raw = el.dataset.count || '0'
    plan.count = {
      value: Number(raw),
      decimals: (raw.split('.')[1] || '').length,
      suffix: el.dataset.suffix || '',
      delay,
    }
    plan.from = { opacity: 0 }
    plan.vars = { opacity: 1, duration: 0.6, ease: 'power2.out', delay }
  } else {
    plan.from = { y: 34, opacity: 0 }
    plan.vars = { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay }
  }

  return plan
}

export default function Motion({ children, className = '' }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const root = document.querySelector('[data-motion-root]')
    if (!root) return

    // Reduced motion: leave everything visible, run no tweens.
    if (reduceMotion()) return

    const plans = []
    const planFor = new WeakMap()
    const tweens = []

    const play = (plan) => {
      if (!plan || plan.done) return
      plan.done = true

      if (plan.count) {
        const { value, decimals, suffix, delay } = plan.count
        const state = { value: 0 }
        plan.el.textContent = formatCount(0, decimals) + suffix
        tweens.push(
          gsap.to(state, {
            value,
            duration: 1.6,
            ease: 'power2.out',
            delay,
            onUpdate: () => {
              plan.el.textContent = formatCount(state.value, decimals) + suffix
            },
          }),
        )
      }

      tweens.push(gsap.fromTo(plan.targets, plan.from, plan.vars))
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-anim]', root).forEach((el) => {
        const plan = makePlan(el)
        plans.push(plan)
        planFor.set(el, plan)

        const rect = el.getBoundingClientRect()
        const onScreen = rect.top < window.innerHeight * 0.92 && rect.bottom > 0
        if (onScreen) {
          play(plan)
        } else {
          gsap.set(plan.targets, plan.from)
        }
      })
    }, root)

    // Show a block as soon as it reaches the screen.
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return
                io.unobserve(entry.target)
                play(planFor.get(entry.target))
              })
            },
            { rootMargin: '0px 0px -6% 0px' },
          )
        : null

    // A block that is at or above the lower edge of the screen must be shown,
    // even if it scrolled past quickly or the observer missed it.
    const sweep = () => {
      plans.forEach((plan) => {
        if (plan.done) return
        if (plan.el.getBoundingClientRect().top < window.innerHeight * 0.95) {
          if (io) io.unobserve(plan.el)
          play(plan)
        }
      })
    }

    plans.forEach((plan) => {
      if (!plan.done && io) io.observe(plan.el)
    })

    window.addEventListener('scroll', sweep, { passive: true })
    window.addEventListener('resize', sweep)

    const watchdog = window.setInterval(() => {
      sweep()
      if (plans.every((plan) => plan.done)) window.clearInterval(watchdog)
    }, 200)

    return () => {
      window.clearInterval(watchdog)
      window.removeEventListener('scroll', sweep)
      window.removeEventListener('resize', sweep)
      if (io) io.disconnect()
      tweens.forEach((tween) => tween.kill())
      ctx.revert()
    }
  }, [pathname])

  return (
    <div data-motion-root className={className}>
      {children}
    </div>
  )
}
