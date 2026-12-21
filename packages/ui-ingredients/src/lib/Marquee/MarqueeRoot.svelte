<!--
@component
Scrolls a repeating sequence of items and can pause on interaction.

```svelte
<script lang="ts">
  import {Marquee} from 'ui-ingredients';
</script>

<Marquee.Root pauseOnInteraction side="start" spacing="8px">
  <Marquee.Viewport>
    <Marquee.Content>
      {#each ['Updates', 'Offers', 'News'] as name}
        <Marquee.Item>{name}</Marquee.Item>
      {/each}
    </Marquee.Content>
  </Marquee.Viewport>
</Marquee.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateMarqueeProps,
	type CreateMarqueeReturn,
	createMarquee,
} from './createMarquee.svelte.js';
import {setMarqueeContext} from './MarqueeContext.svelte.js';

export interface MarqueeRootProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateMarqueeReturn>,
		SetOptional<CreateMarqueeProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	children,
	asChild,
	...props
}: MarqueeRootProps = $props();

let createMarqueePropKeys = defineKeyset<CreateMarqueeProps>()([
	'autoFill',
	'defaultPaused',
	'delay',
	'id',
	'ids',
	'loopCount',
	'onComplete',
	'onLoopComplete',
	'onPauseChange',
	'pauseOnInteraction',
	'paused',
	'reverse',
	'side',
	'spacing',
	'speed',
	'translations',
]);

let [createMarqueeProps, localProps] = $derived(
	splitProps(props, createMarqueePropKeys),
);

let id = $props.id();
let marquee = createMarquee(() => ({id, ...createMarqueeProps}));

let mergedProps = $derived(mergeProps(marquee().getRootProps(), localProps));

setMarqueeContext(marquee);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, marquee)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(marquee)}</div>
{/if}
