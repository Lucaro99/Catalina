// Piezas del archivo (carrusel del home).
// Para agregar una: pon la imagen en src/assets/archivo, impórtala aquí y agrégala a la lista.
// "texto" es la descripción que sale en la ventana al hacer clic; "datos" son las etiquetas de abajo.
import glimbelle from '../assets/archivo/glimbelle.jpg';
import ohmyclot from '../assets/archivo/ohmyclot.jpg';
import yoi from '../assets/archivo/yoi.jpg';
import creativeGroup from '../assets/archivo/creative-group.jpg';
import universidad from '../assets/archivo/universidad.jpg';
import funca from '../assets/archivo/funca.jpg';
import ronner from '../assets/archivo/ronner.jpg';
import lilipink from '../assets/archivo/lilipink.jpg';
import calendario from '../assets/archivo/calendario.jpg';

export const archivo = [
  {
    img: glimbelle, titulo: 'Glimbelle', tipo: 'Identidad · joyería',
    texto: 'Identidad para una tienda de joyería. El nombre une "glimmer" (destello) y "belle" (belleza): luminosidad y elegancia. Diseñé el logo, sus variaciones y el manual de marca.',
    datos: ['Logo', 'Manual de marca', 'Raleway · Century Schoolbook'],
  },
  {
    img: yoi, titulo: 'YOI · Sé tú misma', tipo: 'Campaña de relanzamiento',
    texto: 'Campaña para relanzar la marca YOI con el concepto "Tu esencia, tu estilo", pensada para mujeres mayores de 25 años. Incluye key visual, piezas digitales, material impreso para tienda y vitrina.',
    datos: ['Key visual', 'Redes', 'Punto de venta', 'Prueba técnica · 4 días'],
  },
  {
    img: funca, titulo: 'FUNCA', tipo: 'Campaña de matrículas',
    texto: 'Como comunicadora gráfica de FUNCA diseñé las piezas de redes y las campañas de matrícula, junto con mailings, animaciones y videos promocionales.',
    datos: ['Redes', 'Email marketing', 'Video', '2022 – 2023'],
  },
  {
    img: ohmyclot, titulo: 'Oh My Clot', tipo: 'Identidad',
    texto: 'Identidad de marca: logotipo, isologo y manual con sus versiones de color y tipografía.',
    datos: ['Logotipo', 'Isologo', 'Manual de marca'],
  },
  {
    img: creativeGroup, titulo: 'CeraVe · Vichy · La Roche-Posay', tipo: 'Key visual navideño',
    texto: 'Prueba técnica para Creative Group: un key visual de Navidad que reúne las tres marcas y su adaptación a piezas para redes sociales.',
    datos: ['Key visual', 'Redes', 'Prueba técnica'],
  },
  {
    img: ronner, titulo: 'Ronner', tipo: 'Carrusel de moda',
    texto: 'Carrusel para redes que presenta la colección Fall de la marca.',
    datos: ['Redes', 'Moda', 'Prueba técnica'],
  },
  {
    img: universidad, titulo: 'Universidad Internacional Online', tipo: 'Branding · key visual',
    texto: 'Prueba técnica en tres partes: propuesta de logo, key visual para el Máster en Preparación Física y Deportiva y animación de un personaje. El público eran personas de 25 a 40 años que estudian 100 % en línea.',
    datos: ['Logo', 'Key visual', 'Animación'],
  },
  {
    img: calendario, titulo: 'Calendario 2021', tipo: 'Editorial',
    texto: 'Diseño editorial de un calendario de pared para 2021.',
    datos: ['Editorial', 'Impreso'],
  },
  {
    img: lilipink, titulo: 'LiliPink · Siéntete libre', tipo: 'Key visual de campaña',
    texto: 'Campaña para dar a conocer la línea de ropa interior sin costuras (Seamless) de LiliPink, con su key visual y piezas para redes.',
    datos: ['Key visual', 'Redes', 'Prueba técnica · 4 días'],
  },
];
