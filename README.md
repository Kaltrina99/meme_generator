# Meme Generator

A small React app for creating captioned memes from Imgflip templates.

## Requirements

- Node.js and npm
- An internet connection to load the Imgflip template catalog

## Getting started

Install the dependencies and build the app bundle:

```sh
npm install
npm run build
```

Serve the repository root with a local static web server (for example,
`npx http-server .`), then open the address it provides. The generated JavaScript
bundle is written to `dist/index.pack.js`.

To rebuild automatically while editing:

```sh
npm run watch
```

## Data source

Meme templates are provided by the public Imgflip API. The app does not upload or
save captions; they are rendered in the browser.
