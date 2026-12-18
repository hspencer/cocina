# Cocina

Modelo 3D navegable de la remodelación de una cocina, según el anteproyecto del 11 de diciembre de 2026. Permite alternar entre dos propuestas y recorrerlas y compararla con un escaneo del estado actual, en el navegador o en unas Meta Quest 1.

Visor publicado, con las dos propuestas: [Abrir cocina](https://herbertspencer.net/cocina/) (con `https`, necesario para entrar en VR).

## Contenido

| Ruta | Qué es |
| --- | --- |
| `index.html` | Visor público sin escaneo, generado; lo sirve GitHub Pages |
| `Cocina-VR/modelo.mjs` | Geometría, dimensiones y materiales de la propuesta |
| `Cocina-VR/texturas.mjs` | Texturas propias de piedra, suelo y madera de los asientos, sin descargas externas |
| `Cocina-VR/visor.js` | Navegación, comparación y WebXR |
| `Cocina-VR/plantilla.html` | Página y controles del visor |
| `Cocina-VR/compilar.mjs` | Valida y genera los dos GLB, `index.html` y `Cocina.html` |
| `Cocina-VR/Cocina.glb` | Propuesta con acceso, en metros y con el cielo independiente |
| `Cocina-VR/Cocina-bow-window.glb` | Propuesta original con bow window y salida por el pasillo |
| `Cocina-VR/servidor.py` | Servidor local para las Quest |
| `Cocina-VR/Abrir en Quest.command` | Conecta las Quest por USB e inicia el servidor |

Los materiales de trabajo y la comparación con la casa actual se conservan solo en la copia local:

- `fuentes/`: plano, escaneo, fotos y referentes.
- `vistas/`: renders de revisión, escena de Blender y herramientas locales de renderizado.
- `Cocina-VR/Cocina.html`: visor autónomo, con el escaneo completo incrustado. No compartirlo; para mostrar la propuesta basta `Cocina.glb`.

## Compilar

Requiere Node.js 20 o posterior.

```sh
cd Cocina-VR
npm install
npm test
npm run build
```

`Cocina.html` solo se genera si existe `fuentes/escaneo-2026-12-13.glb`. Los cambios se publican al subir `index.html` a `main`.

## Usar el visor

Abre `Cocina-VR/Cocina.html` (o `index.html`, sin comparación) en el navegador. Ambos funcionan sin conexión.

- **Con acceso** y **Bow window** (o la tecla P) cambian de propuesta sin mover la cámara ni cambiar la luz. La opción elegida aparece en el encabezado.
- **Ventana** lleva a la ventana horizontal bajo el aéreo, junto al refrigerador, con vista al patiecito lateral.
- Arrastra para mirar y usa WASD para desplazarte. No hay detección de obstáculos.
- **Ver actual** o la tecla C alternan entre la propuesta y el escaneo.
- Acceso, Despensa y Paso permiten comparar desde el mismo sitio. Al pedir el escaneo desde Jardín, Lavaplatos, Hornos o Ventana, el visor vuelve a Paso, porque esos puntos no se pueden ocupar hoy. Elegir uno de esos destinos vuelve a la propuesta.
- En Planta se ocultan los cielos, las ventanas superiores y el contexto exterior; el escaneo se corta a 1,93 m.
- Mañana, Mediodía y Tarde cambian la luz ilustrativa. No son un estudio de asoleamiento ni corresponden a horas o estaciones medidas.
- Los blancos o huecos del escaneo son zonas sin datos.

## Quest 1 por USB

Necesitas el modo desarrollador habilitado en las gafas, su navegador con WebXR, un cable USB de datos, Python 3 y adb. Si falta adb, descarga [SDK Platform-Tools para Mac](https://developer.android.com/tools/releases/platform-tools/) y descomprime `platform-tools` en Descargas.

1. Conecta únicamente las Quest como dispositivo Android, abre `Abrir en Quest.command` y acepta la depuración USB en las gafas. Si aparece «unauthorized», vuelve a abrirlo después de autorizar.
2. Con la ventana de Terminal abierta, visita `http://localhost:8765` en el navegador de las gafas. Selecciona Acceso y pulsa **Entrar en VR**. Si falla, el mensaje aparece bajo los controles.
3. El gatillo cambia de lugar. El agarre izquierdo cambia entre propuestas; el derecho compara con el escaneo. En el visor público, ambos agarres cambian entre propuestas. Quédate en un sitio despejado y no camines guiándote por los muros virtuales: el modelo no está registrado con tu posición física.
4. Sal de VR y pulsa Control+C en Terminal antes de desconectar el cable.

El servidor se limita al equipo local y solo entrega el visor.

## Criterios y límites

- Las dimensiones provienen del plano fotografiado. La isla mide 0,90 × 1,60 × 0,90 m. Los pasos entre cubiertas son 0,83 m por el acceso, 1,00 m hacia el lavaplatos y 0,91 m hasta el frente nominal de las torres. El refrigerador sobresale y los pisos ocupan parte del paso.
- La propuesta elimina el muro marcado para demolición.
- El sector existente conserva su altura estimada de 2,34 m. Sobre la cocina con isla, el cielo sube 1,50 m: altura propuesta 3,84 m y ventanas altas perimetrales. El nivel exacto depende de medir la altura actual.
- Los muebles son grises lisos satinados y las cubiertas negras, incluida la isla. Los asientos conservan madera natural. Hay un microondas superior y un horno convencional inferior.
- **Con acceso:** la puerta francesa de PVC blanco se traslada al antiguo bow window y se cierra la salida del pasillo estrecho. El vano de 1,55 × 2,10 m es provisional hasta medir la puerta.
- **Bow window:** se conserva el bow window con su antepecho y cubierta, y se mantiene la salida original por el pasillo. Ambas opciones comparten el resto de la cocina.
- Ambas propuestas incluyen una ventana horizontal bajo el aéreo del muro del refrigerador. Da a un patiecito lateral con árbol y un muro situado a 1,50 m de la cara exterior de la cocina. El vano de 1,30 × 0,43 m, el antepecho de 1,02 m y la altura del muro exterior son aproximaciones pendientes de medición.
- El patio llega hasta la cocina, permanece sin techo y conserva la continuidad exterior. La enredadera sigue el deslinde oriente; la bodega queda a la izquierda con ladrillo visto por fuera. Vegetación y extensión exterior son una aproximación visual, sin ropa tendida.
- El visor usa materiales PBR, texturas incrustadas, cantos suavizados y sombras en tiempo real. Las imágenes de referencia no se incluyen en el sitio ni se descargan al abrirlo.
- Hay que verificar en obra la viga, los vanos y los detalles de muebles y equipos. El recorrido VR sigue pendiente de verificación física en Quest 1.
- El escaneo está alineado de forma aproximada y sin reescalar. El origen es la esquina superior izquierda del plano: X = 3,19 − Z del escaneo, Y = 1,63 + Y del escaneo, Z = 1,07 + X del escaneo.

## Licencias

El visor usa [three.js](https://threejs.org), con licencia MIT (`Cocina-VR/LICENCIA-three.txt`).
