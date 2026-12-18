# Cocina

Modelo 3D navegable de la remodelación de una cocina, según el anteproyecto del 11 de diciembre de 2026. Permite recorrer la propuesta y compararla con un escaneo del estado actual, en el navegador o en unas Meta Quest 1.

Visor publicado, solo con la propuesta: https://herbertspencer.net/cocina/ (con `https`, necesario para entrar en VR)

## Contenido

| Ruta | Qué es |
| --- | --- |
| `index.html` | Visor público sin escaneo, generado; lo sirve GitHub Pages |
| `Cocina-VR/modelo.mjs` | Geometría, dimensiones y materiales de la propuesta |
| `Cocina-VR/visor.js` | Navegación, comparación y WebXR |
| `Cocina-VR/plantilla.html` | Página y controles del visor |
| `Cocina-VR/compilar.mjs` | Valida y genera `Cocina.glb`, `index.html` y `Cocina.html` |
| `Cocina-VR/Cocina.glb` | Propuesta en metros, con el cielo como objeto independiente |
| `Cocina-VR/servidor.py` | Servidor local para las Quest |
| `Cocina-VR/Abrir en Quest.command` | Conecta las Quest por USB e inicia el servidor |

Dos elementos existen solo en la copia local, porque contienen datos personales:

- `fuentes/`: plano, escaneo y referentes.
- `Cocina-VR/Cocina.html`: visor autónomo, con el escaneo completo incrustado. No compartirlo; para mostrar la propuesta basta `Cocina.glb`.

## Compilar

Requiere Node.js 20 o posterior.

```sh
cd Cocina-VR
npm install
npm run build
```

`Cocina.html` solo se genera si existe `fuentes/escaneo-2026-12-13.glb`. Los cambios se publican al subir `index.html` a `main`.

## Usar el visor

Abre `Cocina-VR/Cocina.html` (o `index.html`, sin comparación) en el navegador. Ambos funcionan sin conexión.

- Arrastra para mirar y usa WASD para desplazarte. No hay detección de obstáculos.
- **Ver actual** o la tecla C alternan entre la propuesta y el escaneo.
- Acceso, Despensa y Paso permiten comparar desde el mismo sitio. Al pedir el escaneo desde Jardín, Lavaplatos u Hornos, el visor vuelve a Paso, porque esos puntos no se pueden ocupar hoy. Elegir uno de esos destinos vuelve a la propuesta.
- En Planta se oculta el cielo y el escaneo se corta a 1,93 m.
- Los blancos o huecos del escaneo son zonas sin datos.

## Quest 1 por USB

Necesitas el modo desarrollador habilitado en las gafas, su navegador con WebXR, un cable USB de datos, Python 3 y adb. Si falta adb, descarga [SDK Platform-Tools para Mac](https://developer.android.com/tools/releases/platform-tools/) y descomprime `platform-tools` en Descargas.

1. Conecta únicamente las Quest como dispositivo Android, abre `Abrir en Quest.command` y acepta la depuración USB en las gafas. Si aparece «unauthorized», vuelve a abrirlo después de autorizar.
2. Con la ventana de Terminal abierta, visita `http://localhost:8765` en el navegador de las gafas. Selecciona Acceso y pulsa **Entrar en VR**. Si falla, el mensaje aparece bajo los controles.
3. El gatillo cambia de lugar y el botón lateral de agarre alterna entre actual y propuesta. Quédate en un sitio despejado y no camines guiándote por los muros virtuales: el modelo no está registrado con tu posición física.
4. Sal de VR y pulsa Control+C en Terminal antes de desconectar el cable.

El servidor se limita al equipo local y solo entrega el visor.

## Criterios y límites

- Las dimensiones provienen del plano fotografiado. La isla mide 0,90 × 1,60 × 0,90 m. Los pasos entre cubiertas son 0,83 m por el acceso, 1,00 m hacia el lavaplatos y 0,91 m hasta el frente nominal de las torres. El refrigerador sobresale y los pisos ocupan parte del paso.
- La propuesta elimina el muro marcado para demolición.
- La altura general de 2,34 m se estimó en el sector existente.
- Colores y terminaciones son ilustrativos.
- Hay que verificar en obra la altura de la ampliación, la viga, los vanos y los detalles de muebles y equipos.
- El escaneo está alineado de forma aproximada y sin reescalar. El origen es la esquina superior izquierda del plano: X = 3,19 − Z del escaneo, Y = 1,63 + Y del escaneo, Z = 1,07 + X del escaneo.

## Licencias

El visor usa [three.js](https://threejs.org), con licencia MIT (`Cocina-VR/LICENCIA-three.txt`).
