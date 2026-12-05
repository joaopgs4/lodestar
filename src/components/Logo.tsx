// Four-point lodestar inside a sun-yellow tile.
export const STAR_PATH = 'M16 4.5C16.9 11.6 20.4 15.1 27.5 16 20.4 16.9 16.9 20.4 16 27.5 15.1 20.4 11.6 16.9 4.5 16 11.6 15.1 15.1 11.6 16 4.5Z'

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill="var(--sun)" />
      <path d={STAR_PATH} fill="var(--ink)" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <>
      <LogoMark />
      <span>lodestar</span>
    </>
  )
}
