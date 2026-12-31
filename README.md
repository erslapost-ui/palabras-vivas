# Palabras vivas

Juego para iPad que une dibujo y lectoescritura en español, para 6 y 7 años. Cada palabra se dibuja, se ordena, se traza en cursiva ligada y se escribe de memoria. Al terminarla, el dibujo cobra vida en su mundo y entra en «Mi libro».

Tiene cuatro niveles: cinco mundos con 20 palabras cortas; cuatro mundos con 17 palabras más largas, con tildes y nombres propios; cuatro mundos con 19 monstruos y dioses (monstruos, inframundo, panteón griego y dioses egipcios); y geografía de España (6 ríos y 7 cadenas montañosas), cuyas piezas se dibujan, se escriben y se colocan en el mapa. Es un prototipo para uso familiar.

**Abrir la app:** https://erslapost-ui.github.io/palabras-vivas/

## Instalarla en el iPad

1. Abre la dirección en **Safari** con conexión a internet.
2. Toca **Compartir** y después **Añadir a pantalla de inicio**. Si aparece la opción **Abrir como app web**, déjala activada.
3. Abre la app desde el icono nuevo y espera unos segundos con conexión, para que se guarden las imágenes.
4. A partir de ahí funciona sin internet.

Empieza a jugar desde el icono, no desde Safari: el progreso de uno y otro puede guardarse por separado.

## Datos

- Los dibujos, la escritura y los ajustes se guardan solo en el iPad. La app no tiene cuentas, anuncios ni analítica, y no envía lo que hace el niño.
- Si se borra la app o los datos de Safari, se pierde el progreso. En **Para adultos** (toca la rueda dentada) están **Hacer copia** y **Recuperar copia**.
- No subas a este repositorio las copias (`palabras-vivas-AAAA-MM-DD.json`): contienen los dibujos y la escritura del niño, y el repositorio es público.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Pantallas, estilos y lógica |
| `arte.js` | Dibujos guiados paso a paso |
| `trazos.js` | Trazado en cursiva de cada palabra |
| `img/` | Fondos, personajes y herramientas |
| `voz/` | Voces grabadas: cada sílaba, palabra y frase |
| `fuentes/`, `iconos/` | Tipografías, icono y pantallas de arranque |
| `sw.js`, `manifest.webmanifest` | Instalación y uso sin conexión |
| `herramientas/version.mjs` | Recalcula la versión y la lista de archivos de `sw.js` |

No hay dependencias ni compilación.

## Hacer cambios

```sh
python3 -m http.server 8000        # probar en http://localhost:8000
node herramientas/version.mjs      # siempre antes de subir cambios
git commit -am "Descripción" && git push
```

GitHub Pages publica la rama `main`. El iPad busca la versión nueva al volver a la app y la aplica en la portada, nunca a mitad de un dibujo. Si se sube un cambio sin ejecutar `version.mjs`, el iPad seguirá con la versión anterior.

## Créditos

- Ilustraciones generadas con Gemini. El mapa, los ríos y las montañas del nivel 4 están dibujados por código.
- Datos del mapa: comunidades autónomas del Instituto Geográfico Nacional a través de es-atlas (MIT) y ríos y países de Natural Earth (dominio público), muy simplificados. Nombres según el Atlas Nacional de España.
- Voces sintetizadas con Kokoro-82M (licencia Apache 2.0), voces «ef_dora» y «em_alex». Las palabras y frases nuevas hay que grabarlas; mientras tanto las dice la voz del iPad.
- Tipografías Andika y Londrina Solid. Los trazos de cursiva parten de Playwrite. Las licencias están en `fuentes/`.

## Si una publicación se queda en cola

En la pestaña Actions, abre la última ejecución, cancélala y vuelve a lanzarla. También sirve subir un cambio nuevo: GitHub crea otra publicación.
