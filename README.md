<div align="center">

<img src="docs/portada.webp" width="100%" alt="Portada de la web de Jukaa Tattoo: Anime a todo color, en tu piel">

# Jukaa Tattoo

**Tatuajes de anime y cartoon a todo color · Maipú, Santiago de Chile**

[Ver la web](https://jukaatattoo.rodd.es) · [Instagram @jukaatattoo](https://www.instagram.com/jukaatattoo/)

</div>

## Qué es

La web del tatuador Jukaa, rediseñada como el **«Tomo 01» de un manga impreso**: papel, tinta negra y un solo rojo de sello. El color lo ponen solo los tatuajes. La dirección salió de un concurso entre tres propuestas (Viñeta, Póster pop y Estudio de tinta), juzgado con los prototipos abiertos en escritorio y móvil.

## Qué hace

- **Portada con un solo momento animado:** una «aguja» pasa por las viñetas y les pone color en el orden de lectura del manga, con un «BZZZZ!». Si el sistema pide menos movimiento, todo sale ya a color.
- **Galería de obras reales** con filtro por serie y un visor con ficha (personaje · serie · zona) y el botón «Quiero uno así», que rellena el cotizador.
- **Cotizador a WhatsApp:** personaje, zona, tamaño en cm, color, días y mayoría de edad. Escribe el mensaje y abre WhatsApp. La web no guarda ningún dato.
- **Instagram automático:** una GitHub Action diaria trae las últimas publicaciones, guarda las fotos en el propio sitio y publica. El visitante nunca carga nada de Meta.

## Instagram automático

| Pieza | Qué hace |
|---|---|
| `scripts/instagram-sync.mjs` | Lee el feed (Behold.so o la API oficial de Meta), descarga las fotos a `img/ig/` y escribe `data/instagram.json`. Si algo falla, no toca nada. |
| `.github/workflows/instagram.yml` | Lo ejecuta una vez al día y hace commit solo si hay fotos nuevas. |
| `data/instagram-ocultar.txt` | Publicaciones que no deben salir en la web (fotos personales, menores). |
| `data/instagram-fallback.json` | Fotos de respaldo si el JSON no carga. |

Para activarlo hace falta un secreto del repositorio: `BEHOLD_FEED_URL` (recomendado) o `IG_TOKEN`. La cuenta tiene que ser profesional (Creador o Empresa) y el propio Jukaa autoriza la conexión.

## Técnica

HTML, CSS y JavaScript sin librerías. Fuentes Archivo y Dela Gothic One alojadas en el sitio. Imágenes WebP en 480, 800 y 1400 px con `srcset`. Vídeo sin reproducción automática.

- Peso en el móvil: **644 KB** al abrir y **956 KB** al recorrerla entera (antes 9,4 MB).
- 0 peticiones a otros dominios.
- axe-core sin fallos.
- Ficha TattooParlor para Google.

<img src="docs/movil.webp" width="260" alt="La web en el móvil">

---

Diseño y desarrollo: [Rodrigo Negrete](https://rodrigonegrete.es). Los personajes pertenecen a sus autores; aquí se muestran como trabajo realizado.
