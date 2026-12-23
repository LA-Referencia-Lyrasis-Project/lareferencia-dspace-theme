# LA Referencia theme for DSpace Angular 10

This theme customizes the header, navigation, footer, favicon, and homepage banner.

## Setup

Keep the theme files at the root of a Git repository named `lareferencia-dspace-theme`. The repository name is used for the theme directory under `src/themes/` and for its asset URLs.

In the `lareferencia-dspace-docker` project, set `DSPACE_FRONTEND_THEME_REPO` in `.env` to the Git URL of the theme repository.

## Change the logo

Replace [`assets/images/logo.png`](assets/images/logo.png) with your logo. If you change its filename or format, update the image's `src` in [`header.component.html`](app/header/header.component.html). Set the `width` and `height` attributes to match the new image's intrinsic dimensions and update the `alt` text to the name of your repository.

If you want to change the displayed size, edit the `#header-logo` rule in [`header.component.scss`](app/header/header.component.scss).

## Change the favicon

Replace [`assets/images/favicons/favicon.ico`](assets/images/favicons/favicon.ico) with your icon. The deployment script also recognizes `favicon.png` and `favicon.svg` in the same directory and registers the icons it finds. To switch formats and use a single icon, keep only the desired favicon file there.

## Change the colors

Edit [`styles/_theme_sass_variable_overrides.scss`](styles/_theme_sass_variable_overrides.scss).

| Variable | Default | Where it is used |
| --- | --- | --- |
| `$primary` | `#143e3d` | Primary buttons, footer background, and homepage banner background |
| `$secondary` | `#04799c` | Secondary buttons |
| `$highlight` | `#04bab8` | Border below the navigation bar |
| `$open-access` | `#086762` | Open Access badge background |

To change the homepage banner text color, edit `color` in [`home-news.component.scss`](app/home-page/home-news/home-news.component.scss).

## Change the homepage title and subtitle

Open [`home-news.component.html`](app/home-page/home-news/home-news.component.html). In the `@else` block, edit the text inside `<h1>` for the title and inside `<p class="lead mb-0">` for the subtitle.

When DSpace has homepage news configured for the current language in `dspace.cms.home-news`, that content takes precedence. Edit the configured homepage news if you want to change what visitors see in that language.

## Apply your changes

Commit and push the changes to the branch used by the theme checkout. Then run these commands from the `lareferencia-dspace-docker` directory.

```bash
./dspace.sh apply-theme
./dspace.sh rebuild frontend
```

The first command downloads and registers the updated theme in the local DSpace Angular checkout. The second rebuilds and restarts the frontend container.
