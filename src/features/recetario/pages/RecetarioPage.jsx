import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Alerta from '@/features/recetario/components/Alerta/Alerta'
import RecetaBtnNuevo from '@/features/recetario/components/RecetaBtnNuevo/RecetaBtnNuevo'
import useRecetaEditor from '@/features/recetario/hooks/useRecetaEditor'
import styles from './RecetarioPage.module.css'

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

function coincideMomentoDia(receta, filtroMomento) {
  if (filtroMomento === 'todos') return true
  const campoMomento = normalizarTexto(
    receta?.momentoDia ??
      receta?.momentoDelDia ??
      receta?.momento ??
      receta?.ocasion ??
      receta?.categoria ??
      receta?.clasificacionTematica ??
      '',
  )
  return campoMomento.includes(normalizarTexto(filtroMomento))
}

function RecetarioPage() {
  const { recetas, isLoading, error, cargarRecetas } = useRecetaEditor()

  const [filtroTiempo, setFiltroTiempo] = useState('todos')
  const [filtroDificultad, setFiltroDificultad] = useState('todas')
  const [filtroMomento, setFiltroMomento] = useState('todos')

  useEffect(() => {
    cargarRecetas()
  }, [cargarRecetas])

  const recetasFiltradas = useMemo(() => {
    return recetas.filter(
      (receta) =>
        coincideTiempo(receta, filtroTiempo) &&
        coincideDificultad(receta, filtroDificultad) &&
        coincideMomentoDia(receta, filtroMomento),
    )
  }, [recetas, filtroTiempo, filtroDificultad, filtroMomento])

  const hayFiltrosActivos =
    filtroTiempo !== 'todos' || filtroDificultad !== 'todas' || filtroMomento !== 'todos'

  function limpiarFiltros() {
    setFiltroTiempo('todos')
    setFiltroDificultad('todas')
    setFiltroMomento('todos')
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
        <div
          aria-label="Filtros de recetas"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            alignItems: 'center',
            marginBottom: '1rem',
          }}
        >
          <label>
            Tiempo:{' '}
            <select
              value={filtroTiempo}
              onChange={(e) => setFiltroTiempo(e.target.value)}
            >
              <option value="todos">Todos</option>
              <option value="rapida">Hasta 30 min</option>
              <option value="media">31 a 60 min</option>
              <option value="larga">Más de 60 min</option>
            </select>
          </label>

          <label>
            Dificultad:{' '}
            <select
              value={filtroDificultad}
              onChange={(e) => setFiltroDificultad(e.target.value)}
            >
              <option value="todas">Todas</option>
              <option value="facil">Fácil</option>
              <option value="media">Media</option>
              <option value="dificil">Difícil</option>
            </select>
          </label>

          <label>
            Momento del día:{' '}
            <select
              value={filtroMomento}
              onChange={(e) => setFiltroMomento(e.target.value)}
            >
              <option value="todos">Todos</option>
              <option value="desayuno">Desayuno</option>
              <option value="almuerzo">Almuerzo</option>
              <option value="cena">Cena</option>
              <option value="snack">Snack / Merienda</option>
            </select>
          </label>

          {hayFiltrosActivos && (
            <button type="button" onClick={limpiarFiltros}>
              Limpiar filtros
            </button>
          )}

          <span>
            Mostrando {recetasFiltradas.length} de {recetas.length}
          </span>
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
          <button type="button" onClick={limpiarFiltros}>
            Restablecer filtros
          </button>
        </article>
      )}

      {recetasFiltradas.length > 0 && (
        <ul className={styles.recipeList}>
          {recetasFiltradas.map((receta) => (
            <li className={styles.recipeCard} key={receta.id}>
              <div>
                <h2>{receta.nombreReceta ?? receta.titulo ?? 'Receta sin título'}</h2>
                <p>{receta.descripcion}</p>
                <span className={styles.recipeMeta}>
                  {obtenerTiempoTotal(receta)} min · {receta.porciones} porciones ·{' '}
                  {receta.dificultad} ·{' '}
                  {receta.estado === 'publicada' ? 'Publicada' : 'Borrador'}
                </span>
              </div>
              <div>
                <Link className={styles.editLink} to={`/recetas/${receta.id}`}>
                  Ver detalle
                </Link>{' '}
                <Link className={styles.editLink} to={`/recetas/${receta.id}/editar`}>
                  Editar
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default RecetarioPage