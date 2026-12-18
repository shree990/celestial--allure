import { useEffect, useRef, type VideoHTMLAttributes } from 'react'

type SilentVideoProps = Omit<
  VideoHTMLAttributes<HTMLVideoElement>,
  'controls' | 'muted' | 'autoPlay' | 'loop' | 'playsInline'
>

/**
 * Renders a continuously looping, strictly muted background/showcase video
 * with no browser playback controls or autoplay audio.
 */
export function SilentVideo({ preload = 'metadata', ...rest }: SilentVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.defaultMuted = true
    el.muted = true
    const playPromise = el.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {})
    }
  }, [])

  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      preload={preload}
      disablePictureInPicture
      controlsList="nodownload noplaybackrate"
      {...rest}
    />
  )
}
