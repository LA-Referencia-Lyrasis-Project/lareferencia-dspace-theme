# Tema de LA Referencia para DSpace Angular 10

Este tema personaliza la cabecera, la navegación, el pie de página, el favicon y el banner de la página de inicio.

[English](README.md) · [Português (Brasil)](README.pt-BR.md)

## Instalación independiente de DSpace Angular

Desde la raíz de tu copia de `dspace-angular`, usa la versión de Node.js requerida por su archivo `package.json` y ejecuta los siguientes comandos.

```bash
npm ci
cd src/themes
git clone https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-theme.git
cd lareferencia-dspace-theme
./install.sh
```

Conserva el nombre de carpeta `lareferencia-dspace-theme`, ya que el instalador y las URL de los recursos lo usan. El instalador registra los componentes y la hoja de estilos del tema, incorpora las traducciones a los catálogos correspondientes de DSpace y configura el tema predeterminado y el favicon en los archivos YAML de `config/`. También conserva los temas asociados a rutas específicas y crea `config/config.yml` si falta el archivo de configuración base.

Vuelve a la raíz de DSpace Angular e inicia el frontend en modo de desarrollo.

```bash
cd ../../..
npm run start:dev
```

Para compilar en modo de producción, ejecuta `npm run build:prod` desde la raíz de DSpace Angular.

## Instalación con lareferencia-dspace-docker

En tu copia de [lareferencia-dspace-docker](https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-docker), configura el repositorio del tema en `.env`.

```dotenv
DSPACE_FRONTEND_THEME_REPO=https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-theme.git
```

Si usas un fork, conserva el nombre `lareferencia-dspace-theme` y mantén los archivos del tema en la raíz del repositorio.

Desde la raíz del proyecto Docker, ejecuta los siguientes comandos. El instalador requiere Python 3.9 o superior en el equipo anfitrión.

```bash
./dspace.sh apply-theme
./dspace.sh rebuild frontend
```

Ejecuta `apply-theme` una sola vez para clonar el tema en el proyecto Docker, copiarlo a `dspace-angular/src/themes/` y registrarlo en el frontend. El comando `rebuild frontend` recompila el frontend y recrea su contenedor con el tema local y sus traducciones.

## Personalización del tema

Después de instalar o aplicar el tema, realiza los cambios en `dspace-angular/src/themes/lareferencia-dspace-theme/` dentro de la copia de DSpace Angular que estés utilizando.

- **Instalación independiente** — Edita el tema local en `dspace-angular/src/themes/lareferencia-dspace-theme/`. Vuelve a compilar dspace-angular y reinicia el servidor del frontend.
- **Docker** — Edita el tema local en `lareferencia-dspace-docker/dspace-angular/src/themes/lareferencia-dspace-theme/` y ejecuta `./dspace.sh rebuild frontend` desde la raíz del proyecto Docker.

Las rutas de recursos y estilos que se indican a continuación son relativas a la carpeta local del tema.

### Favicon

Reemplaza [`favicon.ico`](assets/images/favicons/favicon.ico) en `assets/images/favicons/`. Si cambias el formato a `favicon.png` o `favicon.svg` después de la instalación, actualiza los atributos `href` y `type` del favicon en la sección `headTags` del tema en la configuración YAML activa de DSpace Angular.

### Logotipo

Reemplaza [`logo.png`](assets/images/logo.png) en `assets/images/`. En [`header.component.html`](app/header/header.component.html), ajusta `width` y `height` a las dimensiones originales de la imagen y usa el nombre de tu repositorio como valor de `alt`. Si cambias el nombre o el formato del archivo, actualiza `src` en ese mismo archivo. Para cambiar el tamaño que se muestra en pantalla, edita la regla `#header-logo` en [`header.component.scss`](app/header/header.component.scss).

### Título y subtítulo de la página de inicio

En una instalación independiente, edita los catálogos de idioma JSON5 en `dspace-angular/src/assets/i18n/`. Con Docker, edita los catálogos del tema en [`assets/i18n/`](assets/i18n/), que se incorporan durante la compilación del frontend. El tema incluye `en.json5`, `es.json5`, `pt-BR.json5` y `pt-PT.json5`.

- `lareferencia.home-news.title` define el título del banner de la página de inicio.
- `lareferencia.home-news.subtitle` define el texto que aparece debajo del título.

Si DSpace tiene noticias para la página de inicio configuradas mediante `dspace.cms.home-news` en el idioma actual, ese contenido tiene prioridad. Edita las noticias configuradas para cambiar lo que ven los visitantes en ese idioma.

### Tipografía

Para cambiar la fuente, descomenta `$font-family-sans-serif` en [`_theme_sass_variable_overrides.scss`](styles/_theme_sass_variable_overrides.scss) y define la familia tipográfica y las fuentes alternativas que desees. Vuelve a compilar el frontend para aplicar el cambio.

### Colores

Edita [`_theme_sass_variable_overrides.scss`](styles/_theme_sass_variable_overrides.scss).

| Variable | Valor del tema | Dónde se usa |
| --- | --- | --- |
| `$primary` | `#3a5182` | Botones e insignias principales y fondo del banner de inicio |
| `$secondary` | `#04799c` | Botones e insignias secundarios |
| `$highlight` | `#04bab8` | Borde inferior de la barra de navegación |
| `$success` | `#148c72` | Fondo de las insignias de éxito y de acceso abierto |
| `$info` | `#1e6f90` | Botones e insignias informativos |
| `$link-color` | `#205081` | Enlaces generales |
| `$ds-breadcrumb-link-color` | `$link-color` | Enlaces de la ruta de navegación |
| `$footer-background-color` | `#43515f` | Fondo del pie de página |

Las declaraciones comentadas muestran los valores predeterminados de Bootstrap y DSpace que hereda el tema. Para personalizar un valor, descomenta y edita su declaración. Para cambiar el color del texto del banner de inicio, edita la propiedad `color` en [`home-news.component.scss`](app/home-page/home-news/home-news.component.scss).
