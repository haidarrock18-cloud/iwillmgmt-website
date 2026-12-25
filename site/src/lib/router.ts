import { useEffect, useState } from 'react'

export interface Route {
  path: string
  brand: string | null
}

function parse(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [path, qs] = raw.split('?')
  const params = new URLSearchParams(qs || '')
  return { path: path || '', brand: params.get('brand') }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parse)
  useEffect(() => {
    const on = () => {
      setRoute(parse())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export const go = (href: string) => {
  window.location.hash = href
}
