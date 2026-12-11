import arepasDeChocloImg from '@/features/recetario/assets/arepas-de-choclo.jpg'
import ajiacoSantaferenoImg from '@/features/recetario/assets/ajiaco-santafereno.jpg'
import pataconesConHogaoImg from '@/features/recetario/assets/patacones-con-hogao.jpg'
import arrozConCocoImg from '@/features/recetario/assets/arroz-con-coco.jpg'
import empanadasDeCarneImg from '@/features/recetario/assets/empanadas-de-carne.jpg'

export const recetas = [
  {
    id: 1,
    nombreReceta: 'Arepas de choclo',
    descripcion: 'Arepas dulces de maíz tierno, doradas y servidas con queso.',
    imagenPrincipal: arepasDeChocloImg,
    tiempoPreparacion: 15,
    tiempoCoccion: 20,
    porciones: 4,
    dificultad: 'facil',
    momentoDia: 'desayuno',
    estado: 'publicada',
    ingredientes: [
      {
        id: 101,
        nombreIngrediente: 'Maíz tierno desgranado',
        cantidad: 500,
        unidad: 'g',
        productoNutresa: null,
      },
      {
        id: 102,
        nombreIngrediente: 'Queso campesino rallado',
        cantidad: 250,
        unidad: 'g',
        productoNutresa: { nombre: 'Queso Campesino', marca: 'Colanta / Nutresa' },
      },
      {
        id: 103,
        nombreIngrediente: 'Mantequilla',
        cantidad: 2,
        unidad: 'cdas',
        productoNutresa: { nombre: 'Mantequilla con sal', marca: 'La Fina' },
      },
    ],
    pasos: [
      { numeroPaso: 1, descripcion: 'Licúa o muele el maíz tierno con una pizca de sal hasta obtener una mezcla suave.' },
      { numeroPaso: 2, descripcion: 'Incorpora el queso campesino rallado y la mantequilla derretida hasta integrar.' },
      { numeroPaso: 3, descripcion: 'Forma discos medianos y ásalos en una sartén engrasada a fuego medio hasta dorar por ambos lados.' },
    ],
  },
  {
    id: 2,
    nombreReceta: 'Ajiaco santafereño',
    descripcion: 'Sopa tradicional de pollo, papas y guascas, acompañada de crema y alcaparras.',
    imagenPrincipal: ajiacoSantaferenoImg,
    tiempoPreparacion: 25,
    tiempoCoccion: 70,
    porciones: 6,
    dificultad: 'media',
    momentoDia: 'almuerzo',
    estado: 'publicada',
    pasos: [
      { numeroPaso: 1, descripcion: 'Cocina las pechugas de pollo con cebolla larga, ajo y mazorcas en agua con sal.' },
      { numeroPaso: 2, descripcion: 'Agrega las papas criolla, pastusa y sabanera en rodajas y cocina hasta que espese.' },
      { numeroPaso: 3, descripcion: 'Añade las guascas al final, desmecha el pollo y sirve con crema de leche, alcaparras y aguacate.' },
    ],
  },
  {
    id: 3,
    nombreReceta: 'Patacones con hogao',
    descripcion: 'Patacones crujientes acompañados de hogao casero.',
    imagenPrincipal: pataconesConHogaoImg,
    tiempoPreparacion: 15,
    tiempoCoccion: 20,
    porciones: 4,
    dificultad: 'facil',
    momentoDia: 'snack',
    estado: 'publicada',
    pasos: [
      { numeroPaso: 1, descripcion: 'Corta el plátano verde en trozos gruesos y fríelos a fuego medio hasta que se ablanden.' },
      { numeroPaso: 2, descripcion: 'Aplasta cada trozo y vuelve a freír a fuego alto hasta que queden dorados y crujientes.' },
      { numeroPaso: 3, descripcion: 'Sofríe tomate, cebolla larga y ajo para el hogao y sirve caliente sobre los patacones.' },
    ],
  },
  {
    id: 4,
    nombreReceta: 'Arroz con coco',
    descripcion: 'Arroz costeño cocinado con leche de coco y un toque dulce.',
    imagenPrincipal: arrozConCocoImg,
    tiempoPreparacion: 10,
    tiempoCoccion: 35,
    porciones: 5,
    dificultad: 'media',
    momentoDia: 'almuerzo',
    estado: 'publicada',
    pasos: [
      { numeroPaso: 1, descripcion: 'Reduce la primera leche de coco a fuego medio hasta formar el titoté dorado.' },
      { numeroPaso: 2, descripcion: 'Agrega la segunda leche de coco, sal, azúcar y uvas pasas, y deja hervir.' },
      { numeroPaso: 3, descripcion: 'Incorpora el arroz lavado, cocina hasta secar y tapa a fuego bajo por 20 minutos.' },
    ],
  },
  {
    id: 5,
    nombreReceta: 'Empanadas de carne',
    descripcion: 'Empanadas de maíz rellenas de carne y papa, servidas con ají.',
    imagenPrincipal: empanadasDeCarneImg,
    tiempoPreparacion: 40,
    tiempoCoccion: 25,
    porciones: 8,
    dificultad: 'media',
    momentoDia: 'cena',
    estado: 'publicada',
    pasos: [
      { numeroPaso: 1, descripcion: 'Prepara el relleno mezclando carne desmechada, papa cocida en cubos y hogao.' },
      { numeroPaso: 2, descripcion: 'Amasa la harina de maíz con agua tibia y sal, forma discos delgados y rellénalos.' },
      { numeroPaso: 3, descripcion: 'Cierra los bordes firmemente y fríe en aceite caliente hasta que estén doradas y crocantes.' },
    ],
  },
]

