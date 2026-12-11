import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import RecetaIngredientes from '@/features/recetario/components/RecetaIngredientes/RecetaIngredientes'
import RecetaPasos from '@/features/recetario/components/RecetaPasos/RecetaPasos'
import useRecetaDetalle from '@/features/recetario/hooks/useRecetaDetalle.js'
import { puedeEditarReceta } from '@/features/recetario/utils/permisosRecetario'
import botonesStyles from '@/features/recetario/styles/recetarioBotones.module.css'
import styles from '@/features/recetario/pages/RecetaDetallePage.module.css'

function obtenerTexto(valor, alternativo = '') {
  if (valor == null || valor === '') return alternativo
  if (typeof valor === 'string' || typeof valor === 'number') {
    return String(valor)
  }
  if (Array.isArray(valor)) {
    return valor
      .map((elemento) => obtenerTexto(elemento))
      .filter(Boolean)
      .join(', ')
  }
  if (typeof valor === 'object') {
    return obtenerTexto(
      valor.descripcion ??
        valor.nombreReceta ??
        valor.titulo ??
        valor.nombre ??
        valor.label ??
        valor.name ??
        valor.valor,
      alternativo,
    )
  }
  return String(valor)
}

const DIFICULTAD_ETIQUETAS = {
  facil: 'Fácil',
  media: 'Media',
  dificil: 'Difícil',
}

const ESTADO_ETIQUETAS = {
  publicada: 'Publicada',
  borrador: 'Borrador',
}

function formatearMinutos(valor, alternativo = 'No especificado') {
  const texto = obtenerTexto(valor, '')
  if (!texto) return alternativo
  return /^\d+(\.\d+)?$/.test(texto.trim()) ? `${texto.trim()} min` : texto
}

function RecetaDetallePage() {
  const { id } = useParams()
  const { isAuthenticated, user, token } = useAuth()
  const { receta, isLoading, error, empty } = useRecetaDetalle(id)
  const [imagenFallida, setImagenFallida] = useState('')

  const puedeEditar = puedeEditarReceta(user, { isAuthenticated, token })

  const titulo = obtenerTexto(
    receta?.nombreReceta ?? receta?.titulo ?? receta?.nombre ?? receta?.title,
    'Receta sin título',
  )
  const imagen = obtenerTexto(
    receta?.imagenPrincipal ??
      receta?.imagenUrl ??
      receta?.imagen ??
      receta?.urlImagen ??
      receta?.image,
  )
  const mostrarImagen = Boolean(imagen) && imagenFallida !== imagen

  const dificultadCruda = obtenerTexto(
    receta?.dificultad ?? receta?.difficulty,
    '',
  )
  const estadoCrudo = obtenerTexto(
    receta?.estadoPublicacion ?? receta?.estado,
    '',
  )

  const metadatos = [
    {
      etiqueta: 'Preparación',
      valor: formatearMinutos(
        receta?.tiempoPreparacion ?? receta?.tiempo ?? receta?.preparationTime,
      ),
    },
    {
      etiqueta: 'Cocción',
      valor: formatearMinutos(receta?.tiempoCoccion ?? receta?.cookingTime),
    },
    {
      etiqueta: 'Porciones',
      valor: obtenerTexto(
        receta?.porciones ?? receta?.raciones ?? receta?.servings,
        'No especificadas',
      ),
    },
    {
      etiqueta: 'Dificultad',
      valor:
        DIFICULTAD_ETIQUETAS[dificultadCruda.toLowerCase()] ??
        (dificultadCruda || 'No especificada'),
    },
    {
      etiqueta: 'Estado',
      valor:
        ESTADO_ETIQUETAS[estadoCrudo.toLowerCase()] ??
        (estadoCrudo || 'Sin publicar'),
    },
  ]

  return (
    <div className={styles.detalle}>
      <Link className={styles.enlaceVolver} to="/recetario">
        ← Volver al recetario
      </Link>

      {isLoading && (
        <p className={styles.estado} role="status">
          Cargando receta...
        </p>
      )}

      {!isLoading && error && (
        <p className={`${styles.estado} ${styles.estadoError}`} role="alert">
          No fue posible cargar la receta. Inténtalo de nuevo más tarde.
        </p>
      )}

      {!isLoading && !error && (empty || !receta) && (
        <p className={styles.estado} role="status">
          No se encontró la receta solicitada.
        </p>
      )}

      {!isLoading && !error && !empty && receta && (
        <>
          <section className={styles.seccion} aria-label={`Receta: ${titulo}`}>
            <article className={styles.contenidoPrincipal}>
              <div className={styles.encabezado}>
                <h1>{titulo}</h1>
                {receta.descripcion || receta.resumen ? (
                  <p>{obtenerTexto(receta.descripcion ?? receta.resumen)}</p>
                ) : null}
              </div>

              <section className={styles.seccionContenido}>
                <h2>Clasificación temática</h2>
                <p>
                  {obtenerTexto(
                    receta.clasificacionTematica ??
                      receta.clasificacion ??
                      receta.categoria ??
                      receta.theme,
                    'Sin clasificación',
                  )}
                </p>
              </section>

              <RecetaIngredientes recetaId={id} />
              <RecetaPasos recetaId={id} />

              {receta.notas || receta.consejos || receta.contenido ? (
                <section className={styles.seccionContenido}>
                  <h2>Notas adicionales</h2>
                  <p>
                    {obtenerTexto(
                      receta.notas ?? receta.consejos ?? receta.contenido,
                    )}
                  </p>
                </section>
              ) : null}
            </article>

            <section
              className={styles.panelLateral}
              aria-label="Imagen y datos de la receta"
            >
              <div className={styles.imagenPrincipal}>
                {mostrarImagen ? (
                  <img
                    src={imagen}
                    alt={titulo}
                    onError={() => setImagenFallida(imagen)}
                  />
                ) : (
                  <p className={styles.imagenNoDisponible}>
                    Imagen de receta no disponible
                  </p>
                )}
              </div>

              <section
                className={styles.tarjetaMetadatos}
                aria-labelledby="metadatos-titulo"
              >
                <h2 id="metadatos-titulo">Detalles de la receta</h2>
                <ul
                  className={styles.metadatos}
                  aria-label="Información de la receta"
                >
                  {metadatos.map(({ etiqueta, valor }) => (
                    <li className={styles.metadato} key={etiqueta}>
                      <span className={styles.etiquetaMetadato}>
                        {etiqueta}
                      </span>
                      <strong className={styles.valorMetadato}>{valor}</strong>
                    </li>
                  ))}
                </ul>
              </section>
            </section>
          </section>

          <nav className={styles.acciones} aria-label="Acciones de receta">
            <Link
              className={`${botonesStyles.boton} ${botonesStyles.botonPrimario}`}
              to={`/recetas/${encodeURIComponent(id)}/cocina`}
            >
              Iniciar modo cocina
            </Link>
            {puedeEditar && (
              <Link
                className={`${botonesStyles.boton} ${botonesStyles.botonSecundario}`}
                to={`/recetas/${encodeURIComponent(id)}/editar`}
              >
                Editar receta
              </Link>
            )}
          </nav>
        </>
      )}
    </div>
  )
}

export default RecetaDetallePage