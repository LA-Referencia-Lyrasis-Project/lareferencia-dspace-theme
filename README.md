# LA Referencia theme for DSpace Angular 10

This theme customizes the header, navigation, footer, favicon, and homepage banner.

## Install in a standalone DSpace Angular checkout

Place the theme files in `src/themes/lareferencia-dspace-theme/` inside your DSpace Angular checkout. Use that directory name because it is part of the theme's asset URLs.

From the DSpace Angular root, install the Angular project's dependencies and run the theme installer.

```bash
npm ci
./src/themes/lareferencia-dspace-theme/install.sh
```

You can also run `./install.sh` from inside the theme directory. The installer registers the theme's components and CSS, merges its translations, and sets it as the default theme in each existing `config.yml`, `config.yaml`, or `config.*.yml` or `config.*.yaml` file under `config/`. It keeps any route-specific themes and registers the favicon in each configuration. If the checkout has no base config, it creates `config/config.yml`.

Run the installer again after updating the theme, its translations, its favicon, or adding a configuration file. Start the frontend with `npm run start:dev` for development, or build it with `npm run build:prod` for production.

## Install with lareferencia-dspace-docker

In the `lareferencia-dspace-docker` project, set `DSPACE_FRONTEND_THEME_REPO` in `.env` to the Git URL of the theme repository. The repository must be named `lareferencia-dspace-theme` and contain the theme files at its root. Use the Docker commands in [Apply changes with Docker](#apply-changes-with-docker).

## Change the logo

Replace [`assets/images/logo.png`](assets/images/logo.png) with your logo. If you change its filename or format, update the image's `src` in [`header.component.html`](app/header/header.component.html). Set the `width` and `height` attributes to match the new image's intrinsic dimensions and update the `alt` text to the name of your repository.

If you want to change the displayed size, edit the `#header-logo` rule in [`header.component.scss`](app/header/header.component.scss).

## Change the favicon

Replace [`assets/images/favicons/favicon.ico`](assets/images/favicons/favicon.ico) with your icon. Both installers also recognize `favicon.png` and `favicon.svg` in the same directory and registers the icons it finds. To switch formats and use a single icon, keep only the desired favicon file there.

## Change the colors

Edit [`styles/_theme_sass_variable_overrides.scss`](styles/_theme_sass_variable_overrides.scss).

| Variable | Default | Where it is used |
| --- | --- | --- |
| `$primary` | `#3a5182` | Primary buttons and badges, footer background, and homepage banner background |
| `$secondary` | `#04799c` | Secondary buttons and badges |
| `$highlight` | `#04bab8` | Border below the navigation bar |
| `$success` | `#148c72` | Success and Open Access badge backgrounds |
| `$info` | `#1e6f90` | Links and info badges |

Links and the remaining badge variants use the default DSpace theme colors.

To change the homepage banner text color, edit `color` in [`home-news.component.scss`](app/home-page/home-news/home-news.component.scss).

## Change the homepage title and subtitle

Open the file for your language in [`assets/i18n/`](assets/i18n/). Edit `lareferencia.home-news.title` for the title and `lareferencia.home-news.subtitle` for the subtitle. The theme includes English, Spanish, Brazilian Portuguese, and European Portuguese. To add a language, use the same locale filename as DSpace Angular.

When DSpace has homepage news configured for the current language in `dspace.cms.home-news`, that content takes precedence. Edit the configured homepage news if you want to change what visitors see in that language.

## Apply changes with Docker

Commit and push the changes to the branch used by the theme checkout. Then run these commands from the `lareferencia-dspace-docker` directory.

```bash
./dspace.sh apply-theme
./dspace.sh rebuild frontend
```

The first command downloads and registers the updated theme in the local DSpace Angular checkout. The second merges the theme translations into the DSpace language files during the build and restarts the frontend container.
