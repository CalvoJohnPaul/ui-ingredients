---
id: navigation-menu
title: Navigation Menu
description: Organize site links into dropdowns with pointer and keyboard navigation.
---

<demo>

## Anatomy

<anatomy>

## Usage

Give each item a unique `value`. The trigger, content and links inherit it from the item. For a direct link, omit the trigger and content.

```svelte
<script lang="ts">
  import {NavigationMenu} from 'ui-ingredients';
</script>

<NavigationMenu.Root aria-label="Main">
  <NavigationMenu.List>
    <NavigationMenu.Item value="products">
      <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Link href="/analytics">Analytics</NavigationMenu.Link>
        <NavigationMenu.Link href="/reports">Reports</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item value="pricing">
      <NavigationMenu.Link href="/pricing">Pricing</NavigationMenu.Link>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

## Keyboard navigation

Use Left and Right to move between horizontal items. Press Enter or Space to open a trigger, Down to focus the first link, and Escape to close. Set `orientation="vertical"` for a vertical list.

## Shared viewport

Move the content outside the list to display multiple panels in the same location. Give each content panel the value of its matching item. Triggers manage keyboard focus across the viewport automatically.

```svelte
<NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item value="docs">
      <NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>
    </NavigationMenu.Item>
  </NavigationMenu.List>
  <NavigationMenu.ViewportPositioner>
    <NavigationMenu.Viewport>
      <NavigationMenu.Content value="docs">
        <NavigationMenu.Link href="/guide">Guide</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Viewport>
  </NavigationMenu.ViewportPositioner>
</NavigationMenu.Root>
```

## API Reference

<api>
