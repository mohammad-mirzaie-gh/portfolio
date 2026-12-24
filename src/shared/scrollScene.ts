'use client'

import { useEffect, type RefObject } from 'react'

// One shared animation loop for every scroll scene of the site.
// A scene measures its element and writes the result into CSS variables; the stylesheet does the rest
// with transform and opacity only, so React never re-renders while the page scrolls.
// The value follows the scroll with a little inertia (FOLLOW_MS), which is what makes the motion feel soft.
//
// Each frame first reads every scene (layout is clean, so the reads cost nothing extra), then writes them all:
// mixing the two would make the browser lay the page out again for every scene. A scene whose value did not
// change (one that is off the screen, or one that has settled) is not written at all, because every write of a
// custom property makes the browser restyle the whole section under it.

// The inertia is measured in time, not in frames, so the motion is the same on a 60Hz screen, a 120Hz iPhone or
// Mac, and a browser that saves energy by drawing 30 frames a second (Edge, Safari in low power mode).
const FOLLOW_MS = 110     // how long the value takes to make up about two thirds of the distance
const EPSILON = 0.0004

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

interface Scene {
  measure: () => number
  apply: (value: number) => void
  target: number
  current: number
  written: string      // the last value handed to apply, rounded as it is written
}

const scenes = new Set<Scene>()
let frame = 0
let lastTick = 0

function tick(now: number) {
  frame = 0
  // the first frame of a movement counts as an ordinary one; a long pause (another tab) does not make a jump
  const elapsed = now - lastTick > 250 ? 16.7 : now - lastTick
  lastTick = now
  const follow = 1 - Math.exp(-elapsed / FOLLOW_MS)
  let moving = false
  // 1. read
  scenes.forEach((scene) => { scene.target = scene.measure() })
  // 2. write
  scenes.forEach((scene) => {
    const gap = scene.target - scene.current
    scene.current = Math.abs(gap) < EPSILON ? scene.target : scene.current + gap * follow
    if (scene.current !== scene.target) moving = true
    const rounded = scene.current.toFixed(4)
    if (rounded === scene.written) return
    scene.written = rounded
    scene.apply(scene.current)
  })
  if (moving) frame = requestAnimationFrame(tick)
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(tick)
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// how far a tall "track" has scrolled under its sticky stage: 0 when the track reaches the top of the screen,
// 1 when its end reaches the bottom of the screen
export function pinnedProgress(element: HTMLElement) {
  const { top, height } = element.getBoundingClientRect()
  // the height of the stage, not of the window: on phones the window grows and shrinks with the address bar
  const stage = (element.firstElementChild as HTMLElement | null)?.offsetHeight || window.innerHeight
  return clamp(-top / Math.max(1, height - stage))
}

// how far an element has come into view: 0 when its top enters at the bottom of the screen,
// 1 when its centre reaches the centre of the screen
export function viewProgress(element: HTMLElement) {
  const { top, height } = element.getBoundingClientRect()
  const viewport = window.innerHeight
  return clamp((viewport - top) / (viewport / 2 + height / 2))
}

export interface SceneOptions {
  measure: (element: HTMLElement) => number
  apply?: (element: HTMLElement, value: number) => void
  // what the scene shows when the visitor asked for less motion
  reduced?: number
}

// writes the progress of the scene into --p on the element (or hands it to `apply`)
export function useScrollScene(ref: RefObject<HTMLElement | null>, { measure, apply, reduced = 1 }: SceneOptions) {
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const write = apply ? (value: number) => apply(element, value) : (value: number) => element.style.setProperty('--p', value.toFixed(4))
    if (prefersReducedMotion()) {
      write(reduced)
      return
    }
    const start = measure(element)
    const scene: Scene = { measure: () => measure(element), apply: write, target: start, current: start, written: start.toFixed(4) }
    write(start)
    scenes.add(scene)
    if (scenes.size === 1) {
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
    }
    schedule()
    return () => {
      scenes.delete(scene)
      if (!scenes.size) {
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
      }
    }
    // the measure and apply functions are defined once per component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref])
}
