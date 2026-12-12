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

