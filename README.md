# silician-labs.github.io

Static website for **Silician Labs**, the developer name used on Google Play Console and
App Store Connect. Served by GitHub Pages at https://silician-labs.github.io.

Plain HTML and CSS, no build step. `.nojekyll` disables Jekyll processing.

## Structure

```
index.html          Home: about, app list, contact
styles.css          Shared styles (light and dark)
404.html            Not found page
apps/<slug>/        One folder per published app
  index.html        App overview and store links
  privacy.html      Privacy policy URL for the store listings
  support.html      Support URL for the store listings
```

## Adding an app

1. Create `apps/<slug>/` with `index.html`, `privacy.html` and `support.html`.
2. Add a card for it in the `#apps` section of `index.html`.
3. Use `https://silician-labs.github.io/apps/<slug>/privacy.html` and
   `.../support.html` as the privacy policy and support URLs in both stores.

These URLs are registered in the stores: do not rename or move them once published.

## Local preview

```bash
python3 -m http.server 8000
```
