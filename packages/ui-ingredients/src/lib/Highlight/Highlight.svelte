<!--
@component
Marks matching text in a string.

```svelte
<script lang="ts">
  import {Highlight} from 'ui-ingredients';
</script>

<Highlight text="Red, green, red" query="red" ignoreCase matchAll />
```
-->
<script lang="ts" module>
import type {HighlightWordProps} from '@zag-js/highlight-word';
import {highlightWord} from '@zag-js/highlight-word';
import type {Merge} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';

export interface HighlightProps
	extends Merge<
		Omit<HtmlIngredientProps<'div', HTMLDivElement>, 'children'>,
		HighlightWordProps
	> {}
</script>

<script lang="ts">
let {ref = $bindable(null), asChild, ...props}: HighlightProps = $props();

let highlightWordPropKeys = defineKeyset<HighlightWordProps>()([
	'text',
	'query',
	'ignoreCase',
	'matchAll',
	'exactMatch',
]);

let [highlightWordProps, localProps] = $derived(
	splitProps(props, highlightWordPropKeys),
);

let chunks = $derived(highlightWord(highlightWordProps));
</script>

{#if asChild}
	{@render asChild(() => localProps)}
{:else}
	<div bind:this={ref} {...localProps}>
		{#each chunks as chunk}
			{#if chunk.match}
				<mark>{chunk.text}</mark>
			{:else}
				{chunk.text}
			{/if}
		{/each}
	</div>
{/if}
