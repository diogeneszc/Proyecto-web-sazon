import { useEffect } from 'react'
import Alerta from '@/features/recetario/components/Alerta/Alerta'
import RecetaBtnNuevo from '@/features/recetario/components/RecetaBtnNuevo/RecetaBtnNuevo'
import RecetaGaleria from '@/features/recetario/components/RecetaGaleria/RecetaGaleria'
import useRecetaEditor from '@/features/recetario/hooks/useRecetaEditor'
import styles from './RecetarioPage.module.css'

function RecetarioPage() {
  const { recetas, isLoading, error, cargarRecetas } = useRecetaEditor()

  useEffect(() => {
    cargarRecetas()
  }, [cargarRecetas])

  const estaVacio = !isLoading && !error && recetas.length === 0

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

      <RecetaGaleria
        recetas={recetas}
        isLoading={isLoading}
        error={null}
        empty={estaVacio}
      />
    </section>
  )
}

export default RecetarioPage

