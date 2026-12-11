# Village of the Monks

```sh
npm install
npm run dev
```

Generate the site with `npm run generate`, then check its metadata with
`npm run test:seo`. The Webpack 4.47 update also allows these commands to
run on Node 24 without the OpenSSL legacy provider.

The lane page, its images, and the legacy product records are stored locally;
they no longer require Prismic. After generating the site, run
`npm run test:navigation` to check the menu and local content.
