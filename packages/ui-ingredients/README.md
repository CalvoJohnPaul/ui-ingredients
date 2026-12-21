# UI Ingredients

[![npm version](https://img.shields.io/npm/v/ui-ingredients)](https://www.npmjs.com/package/ui-ingredients)
[![License](https://img.shields.io/npm/l/ui-ingredients)](https://github.com/CalvoJohnPaul/ui-ingredients/blob/main/LICENSE)

Headless, accessible components for [Svelte 5](https://svelte.dev/), powered by [Zag.js](https://zagjs.com/).

[Documentation](https://ui-ingredients.vercel.app/) · [npm](https://www.npmjs.com/package/ui-ingredients) · [GitHub](https://github.com/CalvoJohnPaul/ui-ingredients)

## Features

- **Headless** — Style each component with your own CSS.
- **Accessible** — Built-in keyboard navigation and ARIA support.
- **Composable** — Combine component parts and use `asChild` to render your own elements.
- **Type-safe** — Get TypeScript completions for props and events.
- **Svelte 5** — Use runes and snippets to manage state and customize markup.

## Installation

```bash
npm install ui-ingredients
```

## Usage

```svelte
<script lang="ts">
  import {Checkbox} from 'ui-ingredients';
</script>

<Checkbox.Root name="updates">
  <Checkbox.Control>
    <Checkbox.Indicator>✓</Checkbox.Indicator>
  </Checkbox.Control>
  <Checkbox.Label>Subscribe to updates</Checkbox.Label>
  <Checkbox.HiddenInput />
</Checkbox.Root>
```

## Documentation

Visit the [documentation](https://ui-ingredients.vercel.app/) for component APIs, examples, and guides.

## License

[MIT](https://github.com/CalvoJohnPaul/ui-ingredients/blob/main/LICENSE)
