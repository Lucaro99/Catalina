// Piezas del archivo (carrusel del home).
// Para agregar una: pon la imagen en src/assets/archivo, impórtala aquí y agrégala a la lista.
// "texto" es la descripción que sale en la ventana al hacer clic; "datos" son las etiquetas de abajo.
import ohmyclot from '../assets/archivo/ohmyclot.jpg';
import creativeGroup from '../assets/archivo/creative-group.jpg';
import universidad from '../assets/archivo/universidad.jpg';
import funca from '../assets/archivo/funca.jpg';
import ronner from '../assets/archivo/ronner.jpg';
import lilipink from '../assets/archivo/lilipink.jpg';
import calendario from '../assets/archivo/calendario.jpg';
import acrp from '../assets/archivo/acrp.jpg';
import datalog from '../assets/archivo/datalog.jpg';

export const archivo = [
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
    img: datalog, titulo: 'DataLog', tipo: 'Interfaz de app web',
    texto: 'Interfaz para la app web de DataLog: inicio de sesión con doble verificación, recuperación de contraseña, página de inicio y el módulo de seguridad para crear, administrar y listar usuarios. Formularios, menús y tablas siguen la identidad de la marca.',
    datos: ['UI', 'App web', 'Illustrator', '2024'],
  },
  {
    img: acrp, titulo: 'LawFirm ACRP', tipo: 'Logotipo y web',
    texto: 'Logotipo para un bufete de abogados en dos propuestas: una tipográfica en línea, sobre blanco, y otra apilada en serif sobre azul noche. Incluye la maqueta de la página web y las tarjetas de presentación.',
    datos: ['Logotipo', 'Diseño web', 'Papelería', '2021'],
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
