# Finas Nails

Sitio web de Finas Nails para presentar sus servicios, diseños y medios de contacto.
Incluye Inicio, Servicios y tarifas, Galería, Nosotros y Contacto y Reservas.

## Tecnologías

- HTML5 para el contenido y la navegación.
- CSS3 con variables compartidas, Flexbox, Grid y consultas de medios para el diseño responsive.
- JavaScript sin frameworks para el menú móvil, el carrusel accesible de Inicio y el formulario de citas con historial local.

Es un sitio estático: no utiliza PHP, backend, base de datos, gestor de paquetes ni proceso de compilación.

## Estructura

```text
tpw-grupo01/
├── assets/
│   └── img/
│       ├── logo.jpg
│       ├── slide-1.png ... slide-5.png (originales)
│       └── optimizadas/
│           └── slide-1.jpg ... slide-5.jpg (versiones web del carrusel)
├── css/
│   ├── variables.css
│   ├── cabecera.css
│   ├── estilos.css
│   ├── servicios.css
│   ├── galeria.css
│   ├── nosotros.css
│   └── contacto.css
├── js/
│   ├── carrusel.js
│   ├── contacto.js
│   └── menu.js
├── pages/
│   ├── servicios.html
│   ├── galeria.html
│   ├── nosotros.html
│   └── contacto.html
├── index.html
└── README.md
```

## Ejecución local

Desde la carpeta del repositorio, si tienes Python 3 instalado:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abre [Inicio en el servidor local](http://127.0.0.1:8000/) y utiliza el menú para recorrer las páginas.
Detén el servidor con `Ctrl+C`. También puedes abrir `index.html` directamente en el navegador;
el sitio no requiere instalar dependencias.

El carrusel usa versiones JPEG optimizadas de las cinco fotografías originales para reducir la
carga inicial; los PNG originales se conservan en `assets/img/`. Las fotografías del catálogo de
la galería se cargan desde Pinterest y los vídeos se insertan desde YouTube, por lo que esos
recursos dependen de la conexión y del proveedor externo. El logo está en `assets/img/`.

El formulario valida los campos y genera un enlace `mailto:` con los datos de la solicitud.
El visitante abre su aplicación de correo, revisa y envía el mensaje. El sitio no envía correos
automáticamente ni registra reservas: la cita se confirma al recibir la respuesta del salón.

Al preparar una solicitud también se añade al historial de este navegador mediante `localStorage`.
Puedes eliminar registros individuales o limpiar el historial completo. Los datos no se sincronizan
entre dispositivos ni se envían al salón hasta que envíes el correo. Si el almacenamiento está
bloqueado o el historial está dañado, se muestra un aviso y puedes seguir preparando el correo.
El formulario exige un nombre de al menos tres caracteres, correo, sede y servicio.

## Variables CSS

Todas las páginas cargan `css/variables.css` antes de su hoja específica y, al final,
`css/cabecera.css`. El bloque `:root` reúne la paleta compartida, fuentes, espaciados por función,
radios, sombra de tarjetas y transición de la galería.

Se conservan los nombres que ya utilizaba Galería, como `--color-text-muted`,
`--color-card-bg` y `--transition-smooth`. Por ejemplo, modifica `--color-primary-dark`
para ajustar el acento de las páginas internas o `--radius-card` para cambiar sus tarjetas.

Los colores propios de Inicio permanecen en el selector `body` de `css/estilos.css`
con el prefijo `--color-home-`. Así se mantiene su apariencia diferenciada. Los valores
específicos de un componente que no se comparten permanecen en su hoja.

Las rutas de navegación y recursos son relativas para funcionar también dentro de un
subdirectorio. Desde `pages/` se utiliza `../` para volver a la raíz. Cualquier futuro
`url(...)` de CSS debe resolverse desde `css/`, por ejemplo `../assets/img/logo.jpg`.

## Web pública

[Visitar Finas Nails](https://melanibautistajimenez.github.io/tpw-grupo01/).
URL confirmada mediante la configuración de GitHub Pages y una respuesta HTTP 200 con
el contenido de Finas Nails el 15 de octubre de 2026. La publicación existente utiliza
la rama `main` y la raíz del repositorio.

## Descripción de GitHub (About)

La cuenta disponible tiene permiso para enviar cambios, pero no permisos de administración
para editar los metadatos del repositorio. Una persona con esos permisos puede abrir
[el repositorio](https://github.com/melanibautistajimenez/tpw-grupo01), pulsar el engranaje
de **About** y guardar:

- **Description:** Sitio web de Finas Nails para presentar sus servicios, diseños y medios de contacto.
- **Website:** `https://melanibautistajimenez.github.io/tpw-grupo01/`

## Comprobaciones locales

El repositorio no incluye una suite de pruebas ni herramientas de compilación.
La sintaxis del script puede comprobarse con Node.js, si está instalado:

```sh
node --check js/contacto.js
node --check js/menu.js
```

Al revisar cambios, recorre las cinco páginas en escritorio y móvil, comprueba enlaces,
recursos y consola, y prepara una solicitud de prueba sin abrir ni enviar el correo.
Comprueba también que el historial persista al recargar, permita eliminar registros y limpiar
la lista, y que un fallo del almacenamiento no impida preparar la solicitud.
El menú es desplegable hasta 640 px y horizontal en resoluciones mayores.
La tipografía parte de una base de 18 px con la configuración habitual del navegador;
el texto general, la navegación y los campos usan `rem` para respetar las preferencias
de tamaño del visitante. Los datos secundarios del historial rondan los 16–17 px.
Al modificar variables compartidas, revisa también los estados de navegación y de los botones.
