# Diseño de la landing de SplitOrder

La portada de SplitOrder presenta el producto a dueños y equipos de restaurantes en Chile. Su objetivo es que puedan entender cómo se registran los pedidos, cómo se separa el consumo por persona y qué obtienen al crear una cuenta.

La implementación principal está en [app/page.tsx](app/page.tsx). En el workspace, la guía del panel del SaaS está en `../front/DESIGN.md`. La landing toma de ella la tipografía, la paleta, los paneles y los estados.

## Mensaje y tono

- Abrir con **«La cuenta se separa desde el primer pedido.»** Explicar enseguida que los clientes pueden pedir desde su celular o con el garzón y que cada consumo queda asignado a su nombre.
- Escribir en español de Chile. Usar términos del servicio como **garzón**, **mesa**, **pedido**, **carta** y **comensal**. Mostrar montos en pesos chilenos, por ejemplo **$11.900**.
- En **Funcionalidades**, describir lo que el equipo puede hacer con verbos concretos. En los bloques con capturas, mostrar qué se resuelve durante el servicio.
- El botón principal dice **«Crear cuenta»** y lleva al registro del SaaS. **«Probar demo»** es la acción secundaria de la portada y lleva a la prueba interactiva en la misma página.
- Identificar los ejemplos como tales. Las promesas sobre precios, planes, cancelación o retención de datos deben corresponder al funcionamiento comprobado del producto.

## Identidad visual

| Uso | Color o estilo |
| --- | --- |
| Fondo base y tarjetas | Blanco `#FFFFFF` |
| Fondo de Funcionalidades y marcos de capturas | Gris azulado claro `#F5F8FB` |
| Fondo del video y del cierre | Menta suave `#F1FAF7` |
| Tarjeta destacada de Cuenta por comensal | Menta `#E5F5F0` |
| Fondo de iconos | Menta `#DEF3EE` |
| Acción principal y texto destacado | Verde petróleo `#0F766E` |
| Botón sobre la portada del video | Verde oscuro `#073E3B` |
| Texto principal | Azul oscuro `#0F172A` |
| Texto secundario | `text-slate-600` |
| Bordes y separadores | `border-slate-200` en tarjetas y `border-slate-100` en divisiones internas |

- La portada usa un degradado de blanco a menta y un patrón de puntos suave. El fondo acompaña la comanda sin competir con el titular.
- Usar Geist Sans. El titular de portada es el único `h1`, con peso negrita y tamaño fluido de aproximadamente 39 a 74 px. Los títulos de sección usan `clamp(2rem, 4vw, 3.25rem)`. Las tarjetas usan títulos de 20 a 24 px y el cuerpo suele medir de 14 a 19 px.
- Usar `tabular-nums` en montos y totales. Mantener el total visible y alineado con las cifras individuales.
- Usar iconos Lucide y acompañarlos de texto cuando comuniquen una acción o estado. Usar el isotipo de SplitOrder junto al nombre en la cabecera y el pie.
- Los botones principales tienen esquinas `rounded-xl`, fondo verde petróleo y texto blanco. La acción de portada y la de cierre tienen al menos 52 px de alto. Los controles compactos principales tienen al menos 44 px.
- Las tarjetas usan esquinas de 16 a 28 px, bordes suaves y sombras ligeras. Las sombras más marcadas se reservan para la comanda y el reproductor.

### Estados del servicio

| Estado | Presentación |
| --- | --- |
| Mesa disponible o pedido listo | Fondo teal claro y texto teal oscuro |
| Mesa ocupada o pedido en preparación | Fondo ámbar claro y texto ámbar oscuro |
| Pedido recibido | Fondo gris claro y texto gris oscuro |
| Error o alerta | Texto o fondo rojo acompañado de un mensaje claro |

Mostrar siempre el nombre del estado junto al color. Las capturas del SaaS deben conservar la apariencia de la pantalla real.

## Recorrido de la portada

| Bloque | Función y composición |
| --- | --- |
| Cabecera | Marca, enlaces a Cómo funciona, Funcionalidades y Preguntas frecuentes, acceso al SaaS y botón Crear cuenta. En móvil, la navegación de secciones ocupa una segunda fila. |
| Portada | Beneficio principal y acciones a la izquierda en escritorio. A la derecha, demo de la Mesa 8 presentada como una comanda. En móvil, texto y acciones primero. |
| Cómo funciona | Video de lanzamiento a la izquierda y los tres pasos del servicio a la derecha. Los pasos se apilan con icono, título y texto centrados. En móvil, aparece primero el video. |
| Funcionalidades | Introducción bajo «Tu restaurante, bajo control». Una tarjeta menta a todo el ancho destaca la cuenta por comensal. Debajo se presentan Gestión de mesas, Menú digital con QR, Tablero de pedidos y Roles y seguridad. |
| Situaciones del servicio | Tres bloques muestran un pedido adicional desde la mesa, la hora punta y el cobro por separado. El texto va junto a una captura real del SaaS con datos de ejemplo. En escritorio se alterna el lado de las capturas. En móvil, cada texto precede a su captura. |
| Preguntas frecuentes | Acordeones nativos con `details` y `summary`. Van después de las tres capturas, antes del registro final. |
| Cierre y pie | Tarjeta menta clara con texto oscuro y el mismo botón verde de la portada. El pie reúne la marca, el acceso al SaaS y el correo de soporte. |

## Composición adaptable

- El contenedor principal ocupa el `90%` del ancho y tiene un máximo de `1240px`. Las secciones de fondo completo mantienen el contenido dentro del mismo contenedor.
- Desde `md` (768 px), las tarjetas secundarias de Funcionalidades se distribuyen en dos columnas. Desde `xl` (1280 px), se muestran en cuatro. Las tarjetas de cada fila comparten ancho y alto. Sus vistas internas arrancan a la misma altura y el espacio sobrante queda debajo.
- Desde `lg` (1024 px), se forman las columnas de portada, video y bloques con capturas. Por debajo de ese ancho, mantener el orden de lectura en una sola columna.
- En móvil, los botones deben seguir siendo fáciles de distinguir y pulsar. Las capturas de escritorio conservan su proporción y ofrecen un enlace visible para ampliarlas.

## Demostraciones y recursos

- La [demo de la Mesa 8](components/landing/demo-mesa.tsx) comienza con Ana, Diego y Martín y un total de **$28.800**. Al agregar la limonada de Ana, su cuenta pasa de **$8.900 a $11.900** y el total de la mesa sube a **$31.800**. Los montos de Diego (**$9.200**) y Martín (**$10.700**) se mantienen. La prueba permite separar las cuentas, reiniciar y abrir el registro.
- Mantener los mismos nombres, pedidos y montos en la demo, los ejemplos de Funcionalidades y las capturas. Generar las capturas sobre pantallas reales del SaaS con datos ficticios y sin información privada. Presentarlas como **«Datos de ejemplo»**.
- Usar WebP para las [capturas del menú](public/landing/menu-qr.webp), el [tablero](public/landing/tablero-pedidos.webp) y el [detalle de la mesa](public/landing/panel-mesa.webp). Declarar dimensiones y tamaños de renderizado en `Image`, mantener sus proporciones y describir el contenido con texto alternativo.
- El [video de lanzamiento](public/video/splitorder-launch.mp4) dura 30 segundos, se muestra en 16:9 y usa una [portada del propio video](public/landing/portada-video.webp) que enseña los pedidos desde el celular y con el garzón. El botón **«Ver cómo funciona · 30 s»** inicia la reproducción. Mantener `preload="none"`, reproducción en línea, controles nativos al iniciar y un enlace directo si falla.

## Accesibilidad y revisión

- Mantener visible el foco del teclado. La demo anuncia los cambios de cuenta y respeta la preferencia de movimiento reducido.
- Conservar una jerarquía de títulos y enlaces con nombres comprensibles. Los iconos decorativos quedan fuera de la lectura asistida.
- Revisar desde 320 px y en móvil, tablet y escritorio. Comprobar la ausencia de desplazamiento horizontal y probar la demo, el video, las capturas ampliadas, las preguntas y el enlace de registro.
- La versión actual vive en `/`, con canónico `https://splitorder.cl`, idioma `es-CL` e indexación habilitada. Mantener los enlaces de sección ya compartidos, la imagen social de la Mesa 8 y los datos estructurados coherentes con el contenido visible.
- La versión anterior se conserva en `/v1` durante el desarrollo local. Los lineamientos de este archivo corresponden a la portada actual.
