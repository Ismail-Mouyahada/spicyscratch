# spicyscratch

**spicyscratch** is exported as a component to be directly embedded in your project.

## Installation

Use `npm` or `yarn` to install the package.

```bash
npm install react react-dom @spicyscratch/spicyscratch
# or
yarn add react react-dom @spicyscratch/spicyscratch
```

> **Note**: If you don't want to wait for the next stable release and try out the unreleased changes, use `@spicyscratch/spicyscratch@next`.

#### Self-hosting fonts

By default, spicyscratch will try to download all the used fonts from the [CDN](https://esm.run/@spicyscratch/spicyscratch/dist/prod).

For self-hosting purposes, you'll have to copy the content of the folder `node_modules/@spicyscratch/spicyscratch/dist/prod/fonts` to the path where your assets should be served from (i.e. `public/` directory in your project). In that case, you should also set `window.spicyscratch_ASSET_PATH` to the very same path, i.e. `/` in case it's in the root:

```js
<script>window.spicyscratch_ASSET_PATH = "/";</script>
```

### Dimensions of spicyscratch

spicyscratch takes _100%_ of `width` and `height` of the containing block so make sure the container in which you render spicyscratch has non zero dimensions.

## Demo

Go to [CodeSandbox](https://codesandbox.io/p/sandbox/github/spicyscratch/spicyscratch/tree/master/examples/with-script-in-browser) example.

## Integration

Head over to the [docs](https://docs.spicyscratch.com/docs/@spicyscratch/spicyscratch/integration).

## API

Head over to the [docs](https://docs.spicyscratch.com/docs/@spicyscratch/spicyscratch/api).

## Contributing

Head over to the [docs](https://docs.spicyscratch.com/docs/@spicyscratch/spicyscratch/contributing).
