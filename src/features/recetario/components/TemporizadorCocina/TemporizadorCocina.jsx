import { useEffect, useState } from 'react'
import botonesStyles from '@/features/recetario/styles/recetarioBotones.module.css'
import styles from './TemporizadorCocina.module.css'

function formatearTiempo(segundosTotales) {
  const minutos = Math.floor(segundosTotales / 60)
  const segundos = segundosTotales % 60
  return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`
}

/**
 * Temporizador interactivo opcional para pasos que requieren cocción o reposo.
 *
 * @param {{ segundosIniciales: number }} props
 */
export default function TemporizadorCocina({ segundosIniciales = 0 }) {
  const [segundosRestantes, setSegundosRestantes] = useState(segundosIniciales)
  const [activo, setActivo] = useState(false)

  useEffect(() => {
    if (!activo || segundosRestantes <= 0) return undefined

    const intervalo = window.setInterval(() => {
      setSegundosRestantes((actual) => {
        if (actual <= 1) {
          setActivo(false)
          return 0
        }
        return actual - 1
      })
    }, 1000)

    return () => window.clearInterval(intervalo)
  }, [activo, segundosRestantes])

  if (!segundosIniciales || segundosIniciales <= 0) return null

  const completado = segundosRestantes === 0
  const progresoPorcentaje = Math.round(
    ((segundosIniciales - segundosRestantes) / segundosIniciales) * 100,
  )

  function alternarTemporizador() {
    if (completado) {
      setSegundosRestantes(segundosIniciales)
      setActivo(true)
      return
    }
    setActivo((estado) => !estado)
  }

  function reiniciarTemporizador() {
    setActivo(false)
    setSegundosRestantes(segundosIniciales)
  }

  return (
    <section
      className={`${styles.temporizador} ${completado ? styles.temporizadorListo : ''}`}
      aria-label="Temporizador del paso"
    >
      <div className={styles.cabecera}>
        <div className={styles.info}>
          <span className={styles.etiqueta}>⏱ Temporizador sugerido</span>
          <p className={styles.estadoTexto} role="status" aria-live="polite">
            {completado
              ? '¡Tiempo cumplido! Revisa el punto de cocción.'
              : activo
                ? 'En marcha...'
                : 'Listo para iniciar cuando lo necesites'}
          </p>
        </div>

        <output className={styles.reloj} aria-label="Tiempo restante">
          {formatearTiempo(segundosRestantes)}
        </output>
      </div>

      <progress
        className={styles.barra}
        value={progresoPorcentaje}
        max={100}
        aria-label={`Progreso del temporizador: ${progresoPorcentaje}%`}
      />

      <div className={styles.controles}>
        <button
          type="button"
          className={`${botonesStyles.boton} ${botonesStyles.botonPrimario}`}
          onClick={alternarTemporizador}
        >
          {completado ? 'Repetir tiempo' : activo ? 'Pausar' : 'Iniciar'}
        </button>

        <button
          type="button"
          className={`${botonesStyles.boton} ${botonesStyles.botonSecundario}`}
          onClick={reiniciarTemporizador}
          disabled={!activo && segundosRestantes === segundosIniciales}
        >
          Reiniciar
        </button>
      </div>
    </section>
  )
}
