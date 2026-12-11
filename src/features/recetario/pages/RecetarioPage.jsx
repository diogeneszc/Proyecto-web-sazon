import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Alerta from '@/features/recetario/components/Alerta/Alerta'
import RecetaBtnNuevo from '@/features/recetario/components/RecetaBtnNuevo/RecetaBtnNuevo'
import useRecetaEditor from '@/features/recetario/hooks/useRecetaEditor'
import styles from './RecetarioPage.module.css'
import filtroStyles from './RecetarioFiltros.module.css'

function normalizarTexto(valor) {
  return String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
}

function obtenerTiempoTotal(receta) {
  const prep = Number(receta?.tiempoPreparacion ?? receta?.tiempo ?? 0) || 0
  const coccion = Number(receta?.tiempoCoccion ?? 0) || 0
  return prep + coccion
}

function coincideTiempo(receta, filtroTiempo) {
  if (filtroTiempo === 'todos') return true
  const total = obtenerTiempoTotal(receta)
  if (filtroTiempo === 'rapida') return total > 0 && total <= 30
  if (filtroTiempo === 'media') return total > 30 && total <= 60
  if (filtroTiempo === 'larga') return total > 60
  return true
}

function coincideDificultad(receta, filtroDificultad) {
  if (filtroDificultad === 'todas') return true
  return normalizarTexto(receta?.dificultad) === normalizarTexto(filtroDificultad)
}

const DIFICULTAD_ETIQUETAS = {
  facil: 'Fácil',
  media: 'Media',
  dificil: 'Difícil',
}

function RecetarioPage() {
  const { recetas, isLoading, error, cargarRecetas } = useRecetaEditor()

  const [filtroTiempo, setFiltroTiempo] = useState('todos')
  const [filtroDificultad, setFiltroDificultad] = useState('todas')
  const [imagenesFallidas, setImagenesFallidas] = useState({})

  useEffect(() => {
    cargarRecetas()
  }, [cargarRecetas])

  const recetasFiltradas = useMemo(() => {
    return recetas.filter(
      (receta) =>
        coincideTiempo(receta, filtroTiempo) &&
        coincideDificultad(receta, filtroDificultad),
    )
  }, [recetas, filtroTiempo, filtroDificultad])

  const hayFiltrosActivos =
    filtroTiempo !== 'todos' || filtroDificultad !== 'todas'

  function limpiarFiltros() {
    setFiltroTiempo('todos')
    setFiltroDificultad('todas')
  }

  function marcarImagenFallida(clave, url) {
    setImagenesFallidas((actual) => ({ ...actual, [clave]: url }))
  }

  return (
    <section className={styles.module}>
      <header className={styles.header}>
        <div>
          <h1>Recetario y Contenido</h1>
          <p>Descubre recetas oficiales, técnicas culinarias y contenido temático por ocasión.</p>
        </div>
        <RecetaBtnNuevo />
      </header>

      {error && <Alerta tipo="error">{error}</Alerta>}
      {isLoading && <p role="status">Cargando recetas...</p>}

      {!isLoading && !error && recetas.length > 0 && (
        <div className={filtroStyles.filtrosPanel} aria-label="Filtros de recetas">
          <div className={filtroStyles.filtrosControles}>
            <label className={filtroStyles.filtroGrupo}>
              <span className={filtroStyles.filtroEtiqueta}>Tiempo</span>
              <select
                className={filtroStyles.filtroSelect}
                value={filtroTiempo}
                onChange={(e) => setFiltroTiempo(e.target.value)}
              >
                <option value="todos">Todos</option>
                <option value="rapida">Hasta 30 min</option>
                <option value="media">31 a 60 min</option>
                <option value="larga">Más de 60 min</option>
              </select>
            </label>

            <label className={filtroStyles.filtroGrupo}>
              <span className={filtroStyles.filtroEtiqueta}>Dificultad</span>
              <select
                className={filtroStyles.filtroSelect}
                value={filtroDificultad}
                onChange={(e) => setFiltroDificultad(e.target.value)}
              >
                <option value="todas">Todas</option>
                <option value="facil">Fácil</option>
                <option value="media">Media</option>
                <option value="dificil">Difícil</option>
              </select>
            </label>
          </div>

          <div className={filtroStyles.filtrosResumen}>
            <span className={filtroStyles.contadorResultados}>
              Mostrando {recetasFiltradas.length} de {recetas.length} recetas
            </span>

            {hayFiltrosActivos && (
              <button
                type="button"
                className={filtroStyles.botonLimpiar}
                onClick={limpiarFiltros}
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </div>
      )}

      {!isLoading && !error && recetas.length === 0 && (
        <article className={styles.placeholderCard}>
          <p>No hay recetas disponibles todavía. Crea una receta nueva para comenzar.</p>
          <Link className={styles.editLink} to="/recetas/1">
            Ver detalle de receta de ejemplo
          </Link>
        </article>
      )}

      {!isLoading && !error && recetas.length > 0 && recetasFiltradas.length === 0 && (
        <article className={styles.placeholderCard}>
          <p>No hay recetas que coincidan con los filtros seleccionados.</p>
          <button
            type="button"
            className={filtroStyles.botonLimpiar}
            onClick={limpiarFiltros}
          >
            Restablecer filtros
          </button>
        </article>
      )}

      {recetasFiltradas.length > 0 && (
        <ul className={styles.recipeList}>
          {recetasFiltradas.map((receta) => {
            const titulo = receta.nombreReceta ?? receta.titulo ?? 'Receta sin título'
            const imagen =
              receta.imagenUrl ?? receta.imagenPrincipal ?? receta.imagen ?? receta.urlImagen
            const mostrarImagen =
              Boolean(imagen) && imagenesFallidas[receta.id] !== imagen
            const dificultad =
              DIFICULTAD_ETIQUETAS[normalizarTexto(receta.dificultad)] ??
              receta.dificultad
            const tiempoTotal = obtenerTiempoTotal(receta)

            return (
              <li className={styles.recipeCard} key={receta.id}>
                <Link
                  className={styles.recipeCardLink}
                  to={`/recetas/${encodeURIComponent(receta.id)}`}
                  aria-label={`Ver receta ${titulo}`}
                >
                  <div className={styles.recipeMedia}>
                    {mostrarImagen ? (
                      <img
                        className={styles.recipeImagen}
                        src={imagen}
                        alt={`Fotografía de ${titulo}`}
                        loading="lazy"
                        onError={() => marcarImagenFallida(receta.id, imagen)}
                      />
                    ) : (
                      <div className={styles.recipeSinImagen} aria-hidden="true">
                        Imagen no disponible
                      </div>
                    )}
                    {dificultad && (
                      <span className={styles.recipeBadge}>{dificultad}</span>
                    )}
                  </div>

                  <div className={styles.recipeContent}>
                    <h2 className={styles.recipeTitle}>{titulo}</h2>

                    {receta.descripcion && (
                      <p className={styles.recipeDescription}>{receta.descripcion}</p>
                    )}

                    <div className={styles.recipeMeta}>
                      <span className={styles.metaChip}>{tiempoTotal} min</span>
                      {receta.porciones != null && (
                        <span className={styles.metaChip}>
                          {receta.porciones} porciones
                        </span>
                      )}
                      <span className={styles.metaChip}>
                        {receta.estado === 'publicada' ? 'Publicada' : 'Borrador'}
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default RecetarioPage
