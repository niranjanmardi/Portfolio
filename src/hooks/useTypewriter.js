import { useEffect, useState } from 'react'

/**
 * Cycles through a list of words with a typing / deleting animation.
 * Respects prefers-reduced-motion by simply cycling text without the
 * per-character effect.
 */
export function useTypewriter(words, { typingSpeed = 55, deletingSpeed = 30, pause = 1600 } = {}) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
  }, [])

  useEffect(() => {
    if (reduced) {
      const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2200)
      return () => clearInterval(id)
    }

    if (!deleting && subIndex === words[index].length) {
      const t = setTimeout(() => setDeleting(true), pause)
      return () => clearTimeout(t)
    }

    if (deleting && subIndex === 0) {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
      return
    }

    const t = setTimeout(() => {
      setSubIndex((s) => s + (deleting ? -1 : 1))
    }, deleting ? deletingSpeed : typingSpeed)

    return () => clearTimeout(t)
  }, [subIndex, deleting, index, words, reduced, typingSpeed, deletingSpeed, pause])

  if (reduced) return words[index]
  return words[index].slice(0, subIndex)
}
