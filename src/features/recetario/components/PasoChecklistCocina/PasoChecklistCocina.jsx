import styles from './PasoChecklistCocina.module.css'

/**
 * Checklist interactivo de sub-acciones con barra de progreso interno del paso.
 *
 * @param {{
 *   numeroPaso: number,
 *   subpasos: string[],
 *   completados: boolean[],
 *   onAlternar: (indiceSubpaso: number) => void
 * }} props
 */
export default function PasoChecklistCocina({
  numeroPaso,
  subpasos = [],
  completados = [],
  onAlternar,
}) {
  const total = subpasos.length
  const realizados = completados.filter(Boolean).length
  const porcentaje = total > 0 ? Math.round((realizados / total) * 100) : 100
  const pasoListo = total > 0 && realizados === total

  return (
    <section
      className={styles.checklistSeccion}
      aria-labelledby={`checklist-paso-${numeroPaso}`}
    >
      <div className={styles.progresoInterno}>
        <div className={styles.progresoEncabezado}>
          <h3 id={`checklist-paso-${numeroPaso}`} className={styles.subtitulo}>
            Acciones de este paso
          </h3>
          <span
            className={`${styles.porcentajePill} ${pasoListo ? styles.porcentajeCompleto : ''}`}
            aria-live="polite"
          >
            {porcentaje}%
          </span>
        </div>

        <p className={styles.resumenProgreso} role="status" aria-live="polite">
          {pasoListo
            ? `¡Excelente! Completaste las ${total} acciones de este paso.`
            : `Avance de este paso: ${realizados} de ${total} acciones completadas`}
        </p>

        <progress
          className={`${styles.barraProgreso} ${pasoListo ? styles.barraCompleta : ''}`}
          value={porcentaje}
          max={100}
          aria-label={`Avance de este paso: ${realizados} de ${total} acciones completadas (${porcentaje}%)`}
        />
      </div>

      <ul className={styles.lista}>
        {subpasos.map((accion, indice) => {
          const marcada = Boolean(completados[indice])
          const idCheckbox = `paso-${numeroPaso}-accion-${indice}`

          return (
            <li key={idCheckbox}>
              <label
                htmlFor={idCheckbox}
                className={`${styles.tarea} ${marcada ? styles.tareaCompletada : ''}`}
              >
                <input
                  id={idCheckbox}
                  type="checkbox"
                  className={styles.checkboxNativo}
                  checked={marcada}
                  onChange={() => onAlternar(indice)}
                />
                <span className={styles.casillaVisual} aria-hidden="true">
                  {marcada ? '✓' : ''}
                </span>
                <span className={styles.textoTarea}>{accion}</span>
              </label>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
