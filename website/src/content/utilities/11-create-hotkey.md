---
id: create-hotkey
title: createHotkey
description: Register a keyboard shortcut or key sequence for the lifetime of a Svelte component.
---

## Usage

Call `createHotkey` during component initialization. It starts listening in the browser and removes the listener when the component unmounts.

```svelte
<script lang="ts">
  import {createHotkey} from 'ui-ingredients';

  let search = $state<HTMLInputElement>();

  createHotkey({
    hotkey: 'Mod+K',
    action: () => search?.focus(),
  });
</script>

<input bind:this={search} aria-label="Search" />
```

`Mod` means Command on macOS and Control on Windows and Linux. Use `+` for keys pressed together and `>` for a sequence, such as `G > H`.

## Reactive shortcuts

Pass a function when the shortcut or its settings can change. Here the shortcut only fires when focus is inside the toolbar and editing is enabled.

```svelte
<script lang="ts">
  import {createHotkey} from 'ui-ingredients';

  let toolbar = $state<HTMLDivElement | null>(null);
  let editing = $state(false);

  createHotkey(() => ({
    hotkey: 'Escape',
    target: () => toolbar,
    enabled: editing,
    action: () => (editing = false),
  }));
</script>

<div bind:this={toolbar}>
  <button type="button" onclick={() => (editing = !editing)}>
    {editing ? 'Cancel' : 'Edit'}
  </button>
</div>
```

## Options

- `hotkey` is the shortcut string. `action` receives the matching `KeyboardEvent`.
- `target` defaults to the nearest `EnvironmentProvider` root or the document. Pass an element, document, shadow root, or a function that returns one. Returning `null` pauses registration.
- `enabled` accepts a boolean or predicate and defaults to `true`.
- `preventDefault` defaults to `true`. Set it to `false` to keep the browser's default action.
- `enableOnFormTags` defaults to `false`. Pass `true` or a list such as `['input', 'textarea']` to allow shortcuts while typing. `enableOnContentEditable` separately controls editable content.
- `eventType` defaults to `'keydown'` and also accepts `'keyup'`. Use `requireReset` to ignore repeats while a key is held.
- `capture` defaults to `true` and `stopPropagation` defaults to `false`.
