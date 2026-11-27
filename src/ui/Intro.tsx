import { Suspense, useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'
import type { ReactNode } from 'react'

import { useStore } from '../store'
import { Keys } from './Keys'

export function Intro({ children }: { children: ReactNode }): JSX.Element {
  const [clicked, setClicked] = useState(false)
  const [loading, setLoading] = useState(true)
  const { progress } = useProgress()
  const set = useStore((state) => state.set)

  useEffect(() => {
    if (clicked && !loading) set({ ready: true })
  }, [clicked, loading])

  useEffect(() => {
    if (progress === 100) setLoading(false)
  }, [progress])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.log(`Error attempting to enable fullscreen: ${err.message}`)
      })
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
  }

  return (
    <>
      <Suspense fallback={null}>{children}</Suspense>
      <div className={`fullscreen bg ${loading ? 'loading' : 'loaded'} ${clicked && 'clicked'}`}>
        <div className="stack" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', width: '100vw' }}>
          
          <button className="fullscreen-btn" onClick={toggleFullscreen}>
            [ FULLSCREEN ]
          </button>

          <h1 className="anselm-title">Anselm GP</h1>

          <div className="intro-keys" style={{ marginTop: '2rem', textAlign: 'center' }}>
            <Keys style={{ paddingBottom: 20 }} />
            
            <a className="start-link" href="#" onClick={() => setClicked(true)}>
              {loading ? `loading ${progress.toFixed()} %` : 'Click to start'}
            </a>
          </div>

        </div>
      </div>
    </>
  )
}