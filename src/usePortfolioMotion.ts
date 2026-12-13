import { useEffect } from "react"
import type { RefObject } from "react"

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const easing = "cubic-bezier(.2,.75,.25,1)"

export function usePortfolioMotion(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const nav = root.querySelector<HTMLElement>(".pd-jumps")
    const about = root.querySelector<HTMLElement>(".pd-about")
    if (!nav || !about) return

    const shortcuts = [...nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']")]
    const destinations = shortcuts.flatMap(link => {
      const target = document.getElementById(link.hash.slice(1))
      return target && root.contains(target) ? [{ link, target }] : []
    })
    const timelines = [...root.querySelectorAll<HTMLElement>(".pd-list")]
    let frame = 0
    let selected = -2

    const draw = () => {
      frame = 0
      const viewport = window.innerHeight
      const anchor = Math.min(205, viewport * .27)
      const profile = root.getBoundingClientRect()
      const marks = destinations.map(({ target }) => target.getBoundingClientRect().top)
      const bars = timelines.map(timeline => {
        const rect = timeline.getBoundingClientRect()
        return clamp((viewport * .78 - rect.top) / Math.max(rect.height, 1))
      })
      let current = -1
      let closest = -Infinity
      for (let i = 0; i < marks.length; i++) {
        const mark = marks[i]
        if (mark > anchor) continue
        const isRequested = destinations[i].link.hash === window.location.hash
        if (mark > closest + 1 || (isRequested && Math.abs(mark - closest) <= 1)) {
          current = i
          closest = mark
        }
      }
      if (current !== selected) {
        destinations.forEach(({ link }, i) => {
          if (i === current) link.setAttribute("aria-current", "location")
          else link.removeAttribute("aria-current")
        })
        selected = current
      }
      root.style.setProperty("--pd-progress", String(clamp(-profile.top / Math.max(profile.height - viewport, 1))))
      timelines.forEach((timeline, i) => timeline.style.setProperty("--pd-line", String(bars[i])))
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }

    const batches = [
      { selectors: ".pd-about > div, .pd section > .pd-kicker, .pd section > h2", style: "heading" },
      { selectors: ".pd-photo, .pd-gallery > li", style: "image" },
      { selectors: ".pd-projects > li, .pd-list > li, #portfolio-skills .pd-columns > div, .pd footer", style: "card" },
      { selectors: ".pd-about .pd-actions a, #portfolio-links .pd-actions a", style: "chip" },
    ] as const
    const units = new Map(
      batches.flatMap(({ selectors, style }) => [...root.querySelectorAll<HTMLElement>(selectors)].map(el => [el, style] as const))
    )
    const animations = new Map<HTMLElement, Animation>()
    let watcher: IntersectionObserver | null = null

    const startReveals = () => {
      watcher?.disconnect()
      watcher = null
      animations.forEach(animation => animation.cancel())
      animations.clear()
      if (preference.matches || !("IntersectionObserver" in window) || !("animate" in Element.prototype)) return
      watcher = new IntersectionObserver(entries => {
        for (const entry of entries.filter(x => x.isIntersecting)) {
          const el = entry.target as HTMLElement
          watcher?.unobserve(el)
          // If tabbing jumped directly to this card, keep its focus ring and content fully visible.
          if (el.matches(":focus-within")) continue
          const style = units.get(el)
          const heading = style === "heading"
          const photo = style === "image"
          const chip = style === "chip"
          const n = Array.from(el.parentElement?.children ?? []).indexOf(el)
          const delay = heading ? 0 : (n % 3) * (chip ? 26 : 45)
          const keyframes: Keyframe[] = photo
            ? [{ opacity: .34, transform: "translateY(19px) scale(.975)", clipPath: "inset(7% 0 0 round 12px)" }, { opacity: 1, transform: "none", clipPath: "inset(0 round 12px)" }]
            : [{ opacity: heading ? .26 : .44, transform: `translateY(${chip ? 9 : heading ? 13 : 19}px)` }, { opacity: 1, transform: "none" }]
          const animation = el.animate(keyframes, { duration: photo ? 680 : chip ? 330 : 510, easing, delay, fill: "backwards" })
          animations.set(el, animation)
          animation.onfinish = () => animations.delete(el)
        }
      }, { threshold: .16, rootMargin: "0px 0px -5% 0px" })
      units.forEach((_, el) => watcher?.observe(el))
    }
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return
      for (let el: HTMLElement | null = event.target; el && el !== root; el = el.parentElement) {
        if (!units.has(el)) continue
        animations.get(el)?.cancel()
        animations.delete(el)
        watcher?.unobserve(el)
      }
    }

    startReveals()
    queue()
    addEventListener("scroll", queue, { passive: true })
    addEventListener("resize", queue, { passive: true })
    root.addEventListener("focusin", onFocus)
    preference.addEventListener("change", startReveals)
    return () => {
      removeEventListener("scroll", queue)
      removeEventListener("resize", queue)
      root.removeEventListener("focusin", onFocus)
      preference.removeEventListener("change", startReveals)
      watcher?.disconnect()
      animations.forEach(animation => animation.cancel())
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref])
}
