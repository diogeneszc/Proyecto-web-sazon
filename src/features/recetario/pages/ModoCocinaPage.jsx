import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CelebracionCocina from '@/features/recetario/components/CelebracionCocina/CelebracionCocina'
import EtiquetaDificultad from '@/features/recetario/components/EtiquetaDificultad/EtiquetaDificultad'
import PasoChecklistCocina from '@/features/recetario/components/PasoChecklistCocina/PasoChecklistCocina'
import TemporizadorCocina from '@/features/recetario/components/TemporizadorCocina/TemporizadorCocina'
import useModoCocina from '@/features/recetario/hooks/useModoCocina'
import botonesStyles from '@/features/recetario/styles/recetarioBotones.module.css'
import styles from './ModoCocinaPage.module.css'

function ModoCocinaPage() {
  const { id } = useParams()
  const { receta, pasos, isLoading, error, empty } = useModoCocina(id)
  const [sesion, setSesion] = useState({ id, paso: 0, checksPorPaso: {} })

  const sesionActiva =
    sesion.id === id ? sesion : { id, paso: 0, checksPorPaso: {} }
  const pasoActual = sesionActiva.paso
  const checksPorPaso = sesionActiva.checksPorPaso

  const estaFinalizado = pasos.length > 0 && pasoActual >= pasos.length
  const titulo =
    receta?.nombreReceta || receta?.nombre || receta?.titulo || 'Modo cocina'
  const imagenReceta =
    receta?.imagenUrl ?? receta?.imagenPrincipal ?? receta?.imagen ?? receta?.urlImagen ?? ''

  function obtenerChecksDePaso(indicePaso) {
    const paso = pasos[indicePaso]
    if (!paso) return []
    const mapaPaso = checksPorPaso[indicePaso] ?? {}
    return paso.subpasos.map((_, indiceSubpaso) => Boolean(mapaPaso[indiceSubpaso]))
  }

  function esPasoCompleto(indicePaso) {
    const checks = obtenerChecksDePaso(indicePaso)
    return checks.length > 0 && checks.every(Boolean)
  }

  const totalAccionesReceta = pasos.reduce(
    (acumulado, paso) => acumulado + paso.subpasos.length,
    0,
  )
  const accionesCompletadasReceta = pasos.reduce(
    (acumulado, _, indicePaso) =>
      acumulado + obtenerChecksDePaso(indicePaso).filter(Boolean).length,
    0,
  )
  const pasosCompletados = pasos.reduce(
    (acumulado, _, indicePaso) => acumulado + (esPasoCompleto(indicePaso) ? 1 : 0),
    0,
  )
  const porcentajeGeneral = estaFinalizado
    ? 100
    : totalAccionesReceta > 0
      ? Math.round((accionesCompletadasReceta / totalAccionesReceta) * 100)
      : 0

  const pasoEnCurso = !estaFinalizado ? pasos[pasoActual] : null
  const checksPasoActual = !estaFinalizado ? obtenerChecksDePaso(pasoActual) : []
  const pasoActualCompleto = !estaFinalizado && esPasoCompleto(pasoActual)
  const accionesRestantes = Math.max(
    0,
    checksPasoActual.length - checksPasoActual.filter(Boolean).length,
  )
  const esUltimoPaso = pasoActual === pasos.length - 1

  function alternarSubpaso(indiceSubpaso) {
    setSesion((actual) => {
      const base =
        actual.id === id ? actual : { id, paso: 0, checksPorPaso: {} }
      const mapaActual = base.checksPorPaso[pasoActual] ?? {}
      const siguienteValor = !mapaActual[indiceSubpaso]

      return {
        ...base,
        checksPorPaso: {
          ...base.checksPorPaso,
          [pasoActual]: {
            ...mapaActual,
            [indiceSubpaso]: siguienteValor,
          },
        },
      }
    })
  }

  function irAlPasoAnterior() {
    setSesion((actual) => {
      const base =
        actual.id === id ? actual : { id, paso: 0, checksPorPaso: {} }
      return {
        ...base,
        paso: Math.max(0, base.paso - 1),
      }
    })
  }

  function irAlSiguientePaso() {
    if (!pasoActualCompleto) return
    setSesion((actual) => {
      const base =
        actual.id === id ? actual : { id, paso: 0, checksPorPaso: {} }
      return {
        ...base,
        paso: Math.min(pasos.length, base.paso + 1),
      }
    })
  }

  function irAPasoPermitido(indiceDestino) {
    if (indiceDestino === pasoActual) return
    if (indiceDestino > pasoActual) {
      // No se permite saltar pasos sin completar todos los anteriores.
      for (let i = 0; i < indiceDestino; i += 1) {
        if (!esPasoCompleto(i)) return
      }
    }
    setSesion((actual) => {
      const base =
        actual.id === id ? actual : { id, paso: 0, checksPorPaso: {} }
      return {
        ...base,
        paso: indiceDestino,
      }
    })
  }

  function reiniciarReceta() {
    setSesion({ id, paso: 0, checksPorPaso: {} })
  }

  if (isLoading) {
    return (
      <section className={styles.pagina} aria-live="polite">
        <p className={styles.estado} role="status">
          Preparando tu cocina paso a paso...
        </p>
      </section>
    )
  }

  if (error) {
    return (
      <section className={styles.pagina}>
        <p className={styles.estadoError} role="alert">
          No se pudo cargar la receta: {error}
        </p>
        <nav className={styles.barraSuperior} aria-label="Navegación de retorno">
          <Link
            className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
            to="/recetario"
          >
            ← Volver al recetario
          </Link>
          <Link
            className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
            to={`/recetas/${encodeURIComponent(id)}`}
          >
            Ver detalle
          </Link>
        </nav>
      </section>
    )
  }

  if (empty) {
    return (
      <section className={styles.pagina}>
        <h1>Modo cocina</h1>
        <p className={styles.estado}>
          Esta receta aún no tiene pasos de preparación.
        </p>
        <nav className={styles.barraSuperior} aria-label="Navegación de retorno">
          <Link
            className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
            to="/recetario"
          >
            ← Volver al recetario
          </Link>
          <Link
            className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
            to={`/recetas/${encodeURIComponent(id)}`}
          >
            Ver detalle
          </Link>
        </nav>
      </section>
    )
  }

  return (
    <section className={styles.pagina} aria-label={`Modo cocina: ${titulo}`}>
      <header className={styles.cabecera}>
        <nav className={styles.barraSuperior} aria-label="Navegación de retorno">
          <Link
            className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
            to="/recetario"
          >
            ← Volver al recetario
          </Link>
          <Link
            className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
            to={`/recetas/${encodeURIComponent(id)}`}
          >
            Ver detalle
          </Link>
        </nav>

        <div className={styles.titular}>
          <div className={styles.etiquetasCabecera}>
            <span className={styles.etiquetaModo}>🍳 Modo cocina guiado</span>
            <EtiquetaDificultad
              dificultad={receta?.dificultad ?? receta?.difficulty}
              tamano="sm"
            />
          </div>
          <h1>{titulo}</h1>
        </div>

        <section
          className={styles.progresoGeneral}
          aria-label="Progreso general de la receta"
        >
          <div className={styles.progresoGeneralFila}>
            <span className={styles.progresoGeneralTexto}>
              Progreso general: {pasosCompletados} de {pasos.length}{' '}
              {pasos.length === 1 ? 'paso' : 'pasos'} completados
            </span>
            <strong className={styles.progresoGeneralPorcentaje}>
              {porcentajeGeneral}%
            </strong>
          </div>

          <progress
            className={styles.barraGeneral}
            value={porcentajeGeneral}
            max={100}
            aria-label={`Progreso general de la receta: ${porcentajeGeneral}%`}
          />

          <ol className={styles.stepper} aria-label="Pasos de la receta">
            {pasos.map((paso, indice) => {
              const completado = esPasoCompleto(indice)
              const activo = !estaFinalizado && indice === pasoActual
              let desbloqueado = indice <= pasoActual
              if (!desbloqueado) {
                desbloqueado = true
                for (let i = 0; i < indice; i += 1) {
                  if (!esPasoCompleto(i)) {
                    desbloqueado = false
                    break
                  }
                }
              }

              const clasePaso = completado
                ? styles.stepCompletado
                : activo
                  ? styles.stepActivo
                  : styles.stepBloqueado

              return (
                <li key={paso.numeroPaso} className={styles.stepItem}>
                  <button
                    type="button"
                    className={`${styles.stepBoton} ${clasePaso}`}
                    onClick={() => irAPasoPermitido(indice)}
                    disabled={!desbloqueado}
                    aria-current={activo ? 'step' : undefined}
                    title={
                      desbloqueado
                        ? `Ir al paso ${indice + 1}: ${paso.titulo}`
                        : 'Completa el paso actual para desbloquear este paso'
                    }
                  >
                    <span className={styles.stepNumero} aria-hidden="true">
                      {completado ? '✓' : desbloqueado ? indice + 1 : '🔒'}
                    </span>
                    <span className={styles.stepNombre}>Paso {indice + 1}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      </header>

      {estaFinalizado ? (
        <CelebracionCocina
          recetaId={id}
          titulo={titulo}
          imagen={imagenReceta}
          totalPasos={pasos.length}
          totalAcciones={totalAccionesReceta}
          onReiniciar={reiniciarReceta}
        />
      ) : (
        pasoEnCurso && (
          <div className={styles.experiencia}>
            <article
              key={`paso-tarjeta-${pasoActual}`}
              className={styles.tarjetaPaso}
              aria-live="polite"
            >
              <div className={styles.pasoCabecera}>
                <span className={styles.contadorPaso}>
                  Paso {pasoActual + 1} de {pasos.length}
                </span>
                <h2 className={styles.tituloPaso}>{pasoEnCurso.titulo}</h2>
                <p className={styles.explicacionPaso}>
                  {pasoEnCurso.descripcion}
                </p>
              </div>

              <div className={styles.cuerpoPaso}>
                <div className={styles.columnaAcciones}>
                  <PasoChecklistCocina
                    numeroPaso={pasoEnCurso.numeroPaso}
                    subpasos={pasoEnCurso.subpasos}
                    completados={checksPasoActual}
                    onAlternar={alternarSubpaso}
                  />
                </div>

                <aside
                  className={styles.columnaApoyo}
                  aria-label="Apoyo del paso actual"
                >
                  {pasoEnCurso.ingredientesPaso.length > 0 && (
                    <section
                      className={styles.cajaIngredientes}
                      aria-labelledby="ingredientes-paso-titulo"
                    >
                      <h3
                        id="ingredientes-paso-titulo"
                        className={styles.tituloApoyo}
                      >
                        🥣 Ingredientes para este paso
                      </h3>
                      <ul className={styles.listaIngredientes}>
                        {pasoEnCurso.ingredientesPaso.map((ingrediente, idx) => (
                          <li
                            key={`${pasoEnCurso.numeroPaso}-ing-${idx}`}
                            className={styles.itemIngrediente}
                          >
                            {ingrediente}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {pasoEnCurso.tipChef && (
                    <section
                      className={styles.tipChef}
                      aria-labelledby="tip-chef-titulo"
                    >
                      <h3 id="tip-chef-titulo" className={styles.tipTitulo}>
                        👨‍🍳 Tip del Chef
                      </h3>
                      <p className={styles.tipTexto}>{pasoEnCurso.tipChef}</p>
                    </section>
                  )}

                  {pasoEnCurso.temporizadorSegundos > 0 && (
                    <TemporizadorCocina
                      key={`${id}-paso-${pasoActual}-${pasoEnCurso.temporizadorSegundos}`}
                      segundosIniciales={pasoEnCurso.temporizadorSegundos}
                    />
                  )}
                </aside>
              </div>
            </article>

            <footer className={styles.pieNavegacion}>
              <p
                id="estado-avance-paso"
                className={`${styles.avisoAvance} ${pasoActualCompleto ? styles.avisoListo : styles.avisoBloqueado}`}
                role="status"
                aria-live="polite"
              >
                {pasoActualCompleto
                  ? esUltimoPaso
                    ? '✓ ¡Paso completado al 100%! Ya puedes finalizar tu receta.'
                    : '✓ ¡Paso completado al 100%! Ya puedes avanzar al siguiente paso.'
                  : `🔒 Paso bloqueado: marca ${accionesRestantes} ${accionesRestantes === 1 ? 'acción pendiente' : 'acciones pendientes'} del checklist para habilitar "${esUltimoPaso ? 'Finalizar receta' : 'Siguiente paso'}".`}
              </p>

              <nav
                className={styles.controles}
                aria-label="Navegación de pasos"
              >
                <button
                  className={`${botonesStyles.boton} ${botonesStyles.botonTactil} ${botonesStyles.botonSecundario}`}
                  type="button"
                  onClick={irAlPasoAnterior}
                  disabled={pasoActual === 0}
                >
                  ← Paso anterior
                </button>

                <button
                  className={`${botonesStyles.boton} ${botonesStyles.botonTactil} ${
                    pasoActualCompleto
                      ? botonesStyles.botonPrimario
                      : botonesStyles.botonBloqueado
                  }`}
                  type="button"
                  onClick={irAlSiguientePaso}
                  disabled={!pasoActualCompleto}
                  aria-describedby="estado-avance-paso"
                >
                  {!pasoActualCompleto && (
                    <span aria-hidden="true">🔒 </span>
                  )}
                  {esUltimoPaso ? 'Finalizar receta' : 'Siguiente paso →'}
                </button>
              </nav>
            </footer>
          </div>
        )
      )}
    </section>
  )
}

export default ModoCocinaPage