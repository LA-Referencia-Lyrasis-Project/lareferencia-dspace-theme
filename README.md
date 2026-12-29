# LA Referencia theme for DSpace Angular 10

This theme customizes the header, navigation, footer, favicon, and homepage banner.

[Español](README.es.md) · [Português (Brasil)](README.pt-BR.md)

## Install in a standalone DSpace Angular checkout

From the root of your `dspace-angular` checkout, use the Node.js version required by its `package.json` and run the commands below.

```bash
npm ci
cd src/themes
git clone https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-theme.git
cd lareferencia-dspace-theme
./install.sh
```

Keep the directory name `lareferencia-dspace-theme` because the installer and asset URLs use it. The installer registers the theme's components and stylesheet, merges translations into the matching DSpace catalogs, and sets the default theme and favicon in the YAML files under `config/`. It preserves route-specific themes and creates `config/config.yml` if the checkout has no base config.

Return to the DSpace Angular root and start the development frontend.

```bash
cd ../../..
npm run start:dev
```

For a production build, run `npm run build:prod` from the DSpace Angular root.

## Install with lareferencia-dspace-docker

In your [lareferencia-dspace-docker](https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-docker) checkout, set the theme repository in `.env`.

```dotenv
DSPACE_FRONTEND_THEME_REPO=https://github.com/LA-Referencia-Lyrasis-Project/lareferencia-dspace-theme.git
```

If you use a fork, keep the repository name `lareferencia-dspace-theme` and the theme files at its root.

From the Docker project root, run the following commands. The theme installer requires Python 3.9 or later on the host.

```bash
./dspace.sh apply-theme
./dspace.sh rebuild frontend
```

Run `apply-theme` once to clone the theme into the Docker project, copy it into `dspace-angular/src/themes/`, and register it in the frontend. The `rebuild frontend` command rebuilds and recreates the frontend container with the local theme and its translations.

## Customize the theme

After installing or applying the theme, make your changes in `dspace-angular/src/themes/lareferencia-dspace-theme/` within the DSpace Angular checkout being used.

- **Standalone** — Edit the local theme in `dspace-angular/src/themes/lareferencia-dspace-theme/`. Rebuild the dspace-angular and restart the frontend server.
- **Docker** — Edit the local theme in `lareferencia-dspace-docker/dspace-angular/src/themes/lareferencia-dspace-theme/` and run `./dspace.sh rebuild frontend` from the Docker project root.

The asset and style paths below are relative to your local theme directory.

### Favicon

Replace [`favicon.ico`](assets/images/favicons/favicon.ico) in `assets/images/favicons/`. If you switch to `favicon.png` or `favicon.svg` after installation, update the favicon's `href` and `type` under the theme's `headTags` in the active DSpace Angular YAML config.

### Logo

Replace [`logo.png`](assets/images/logo.png) in `assets/images/`. In [`header.component.html`](app/header/header.component.html), set the image's `width` and `height` to its intrinsic dimensions and set `alt` to your repository name. If you change the filename or format, update `src` in the same file. To change the displayed size, edit the `#header-logo` rule in [`header.component.scss`](app/header/header.component.scss).

### Homepage title and subtitle

For a standalone installation, edit the JSON5 language catalogs in `dspace-angular/src/assets/i18n/`. For Docker, edit the theme's catalogs in [`assets/i18n/`](assets/i18n/), which are merged during the frontend build. The theme includes `en.json5`, `es.json5`, `pt-BR.json5`, and `pt-PT.json5`.

- `lareferencia.home-news.title` sets the homepage banner title.
- `lareferencia.home-news.subtitle` sets the text below the title.

If DSpace has homepage news configured through `dspace.cms.home-news` for the current language, that content takes precedence. Edit the configured homepage news to change what visitors see in that language.

### Typography

To change the font, uncomment `$font-family-sans-serif` in [`_theme_sass_variable_overrides.scss`](styles/_theme_sass_variable_overrides.scss) and set it to the desired font family and fallback fonts. Rebuild the frontend to apply the change.

### Colors

Edit [`_theme_sass_variable_overrides.scss`](styles/_theme_sass_variable_overrides.scss).

| Variable | Theme value | Where it is used |
| --- | --- | --- |
| `$primary` | `#3a5182` | Primary buttons and badges and homepage banner background |
| `$secondary` | `#04799c` | Secondary buttons and badges |
| `$highlight` | `#04bab8` | Border below the navigation bar |
| `$success` | `#148c72` | Success and Open Access badge backgrounds |
| `$info` | `#1e6f90` | Info buttons and badges |
| `$link-color` | `#205081` | Standard links |
| `$ds-breadcrumb-link-color` | `$link-color` | Breadcrumb links |
| `$footer-background-color` | `#43515f` | Footer background |

The commented declarations show the Bootstrap and DSpace defaults inherited by the theme. Uncomment and edit a declaration to override its value. For the homepage banner text color, edit the `color` property in [`home-news.component.scss`](app/home-page/home-news/home-news.component.scss).
