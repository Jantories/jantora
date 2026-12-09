import { useState } from 'react'

type Props = {
  className?: string
  src?: string
}

export function FirstCardFront({
  className = '',
  src = '/card%20(1).html',
}: Props) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      role="img"
      aria-label="บัตรประจำตัวประชาชน"
      className={`absolute inset-0 overflow-hidden ${className}`}
    >
      <iframe
        src={`${src}?embed=1`}
        title="บัตรประจำตัวประชาชน"
        tabIndex={-1}
        aria-hidden="true"
        onLoad={() => setLoaded(true)}
        className={`pointer-events-none absolute inset-0 h-full w-full border-0 bg-transparent transition-opacity duration-75 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
