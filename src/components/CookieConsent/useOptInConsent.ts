import { useSyncExternalStore } from 'react'
import { getOptInCookie, setOptInCookie } from './storage'

const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

const setConsent = (val: boolean) => {
  setOptInCookie(val)
  for (const listener of listeners) listener()
}

/**
 * MapTiler opt-in from localStorage.
 * The server snapshot is `null`, so hydration matches the prerendered HTML;
 * the stored value applies right after hydration.
 */
export const useOptInConsent = () => {
  const consent = useSyncExternalStore(subscribe, getOptInCookie, () => null)
  return [consent, setConsent] as const
}
