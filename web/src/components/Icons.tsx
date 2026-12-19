import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const paths = {
  upload: 'M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  terminal: 'm4 6 6 6-6 6m9 0h7',
  check: 'm4 12 5 5L20 6',
  copy: 'M9 9h11v12H9zM5 15H3V3h11v2',
  pulse: 'M2 12h5l3-8 4 16 3-8h5',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  sliders: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z',
  table: 'M3 4h18v16H3zM3 10h18M9 10v10',
  download: 'M12 3v13m-5-5 5 5 5-5M4 20h16',
  server: 'M3 4h18v6H3zM3 14h18v6H3zM7 7h1m-1 10h1',
}

export function Glyph({ name }: { name: keyof typeof paths }) {
  return <svg className="glyph" width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
}

/**
 * Minimalist 3-node interconnected routing constellation mark.
 * Represents multi-hop Sphinx mixnet routing without shield/padlock clichés.
 */
export function RoutingConstellationIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M8.8 12.6 18.2 7.4" className="constellation-edge" />
      <path d="M8.8 15.4 18.2 20.6" className="constellation-edge" />
      <path d="M20.5 9.2 20.5 18.8" className="constellation-edge" />
      <circle cx="6.5" cy="14" r="2.7" className="constellation-node-origin" />
      <circle cx="20.5" cy="6.2" r="2.7" className="constellation-node-hop" />
      <circle cx="20.5" cy="21.8" r="2.7" className="constellation-node-hop" />
    </svg>
  )
}

export function BanIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m6.2 6.2 11.6 11.6" />
    </svg>
  )
}

export function CheckCircleIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.8 12.2 2.2 2.2 4.3-4.3" />
    </svg>
  )
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  )
}

export function CopyIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m5 12.5 4.5 4.5 9.5-9.5" />
    </svg>
  )
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 4v11" />
      <path d="m7.5 11.5 4.5 4.5 4.5-4.5" />
      <path d="M4.5 19.5h15" />
    </svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}

export function ActivityIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 12h4l2.5-6 5 12 2.5-6H21" />
    </svg>
  )
}
