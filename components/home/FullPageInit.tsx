'use client'

import { useEffect } from 'react'

/**
 * FullPageInit
 *
 * Adds the `fullpage-active` class to <html> while the home page is mounted.
 * This activates scroll-snap on the root scroller and hides the global footer.
 * Cleans up automatically on unmount (route change).
 *
 * Renders nothing — purely a side-effect component.
 */
export function FullPageInit() {
  useEffect(() => {
    const html = document.documentElement
    html.classList.add('fullpage-active')

    return () => {
      html.classList.remove('fullpage-active')
    }
  }, [])

  return null
}
