# Most Likely To

A digital version of the popular party game "Most Likely To" where players are presented with fun scenarios and questions to spark conversation and laughter.

## About the Game

"Most Likely To" is a social party game where players read scenarios and decide which person in the group is most likely to do that particular thing. This web application provides an endless collection of "Most Likely To" questions that you can use at parties, gatherings, or just for fun with friends.

## About This Project

This is a simple, clean web application that randomly displays "Most Likely To" questions. Click "See next" to get a new random question from our collection of scenarios.

## Getting Started

To run this project locally, first install the dependencies:

```bash
npm install
```

## Developing

Once you've installed dependencies, start a development server:

```bash
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

## Deploying

The site is fully static and is hosted on Cloudflare Workers static assets at https://most-likely-to.ondrejsevcik.com (config in `wrangler.jsonc`). Pushes to `main` are deployed by Cloudflare Workers Builds. To deploy by hand, run `npm run deploy` (needs `wrangler login`).
