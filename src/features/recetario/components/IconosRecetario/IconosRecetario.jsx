function baseProps(className) {
  return {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': 'true',
  }
}

export function IconoReloj({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function IconoCoccion({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 3c1.6 2.6 4.5 4.8 4.5 8.2a4.5 4.5 0 1 1-9 0c0-1.6.7-3.1 1.7-4.3.2 1.3 1 2.1 1.9 2.1 1.2 0 1.4-1.7.9-6Z" />
      <path d="M6 19.5h12" />
    </svg>
  )
}

export function IconoPorciones({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 18.5a5.5 5.5 0 0 1 11 0" />
      <circle cx="16.5" cy="9.5" r="2.25" />
      <path d="M15.5 14.5a4.5 4.5 0 0 1 5 4" />
    </svg>
  )
}

export function IconoDificultad({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M4.5 16.5a8.5 8.5 0 1 1 15 0" />
      <path d="M12 14l4-4" />
      <circle cx="12" cy="14" r="1.5" />
    </svg>
  )
}

export function IconoEstado({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 3.5l7 3v5.2c0 4.2-2.9 7.5-7 8.8-4.1-1.3-7-4.6-7-8.8V6.5l7-3Z" />
      <path d="M9.2 12.2l1.9 1.9 3.8-4" />
    </svg>
  )
}

export function IconoLapiz({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M16.5 4.5a2.12 2.12 0 0 1 3 3L8.5 18.5 4 20l1.5-4.5L16.5 4.5Z" />
      <path d="M14.5 6.5l3 3" />
    </svg>
  )
}

export function IconoCorazon({ className = '', relleno = false }) {
  return (
    <svg
      {...baseProps(className)}
      fill={relleno ? 'currentColor' : 'none'}
    >
      <path d="M12 20.25s-7.25-4.55-9.2-8.75C1.35 8.35 3.1 4.75 6.75 4.75c2.05 0 3.65 1.15 4.55 2.55.32.5 1.08.5 1.4 0 .9-1.4 2.5-2.55 4.55-2.55 3.65 0 5.4 3.6 3.95 6.75-1.95 4.2-9.2 8.75-9.2 8.75Z" />
    </svg>
  )
}

export function IconoMarcador({ className = '', relleno = false }) {
  return (
    <svg
      {...baseProps(className)}
      fill={relleno ? 'currentColor' : 'none'}
    >
      <path d="M6.75 4.75A2.25 2.25 0 0 1 9 2.5h6a2.25 2.25 0 0 1 2.25 2.25v15.4c0 .9-.98 1.44-1.74.96L12 18.85l-3.51 2.26c-.76.48-1.74-.06-1.74-.96V4.75Z" />
    </svg>
  )
}

export function IconoTodos({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" />
    </svg>
  )
}

export function IconoDesayunos({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M4.5 10.5h11a1 1 0 0 1 1 1v2a5.5 5.5 0 0 1-5.5 5.5H10a5.5 5.5 0 0 1-5.5-5.5v-2a1 1 0 0 1 1-1Z" />
      <path d="M16.5 11.5H18a2.25 2.25 0 0 1 0 4.5h-1.8" />
      <path d="M8.5 6.5c0-1 .8-1.5.8-2.5" />
      <path d="M12.5 6.5c0-1 .8-1.5.8-2.5" />
    </svg>
  )
}

export function IconoSopas({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M4 12.5h16a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7Z" />
      <path d="M8.5 8.5c0-1 .7-1.6.7-2.5" />
      <path d="M12 8.5c0-1 .7-1.6.7-2.5" />
      <path d="M15.5 8.5c0-1 .7-1.6.7-2.5" />
    </svg>
  )
}

export function IconoTradicionales({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M5.5 10.5h13v5.5a3.5 3.5 0 0 1-3.5 3.5H9a3.5 3.5 0 0 1-3.5-3.5v-5.5Z" />
      <path d="M4 10.5h16" />
      <path d="M9.5 7.5a2.5 2.5 0 0 1 5 0" />
      <path d="M3.5 12.5h2" />
      <path d="M18.5 12.5h2" />
    </svg>
  )
}

export function IconoRapidas({ className = '' }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M13 3.5 6.5 13h5l-1 7.5L17.5 11h-5l.5-7.5Z" />
    </svg>
  )
}



