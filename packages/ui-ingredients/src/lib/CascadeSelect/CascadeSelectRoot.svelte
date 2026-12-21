<!--
@component
Choose a path through nested options, one column at a time.

```svelte
<script lang="ts">
  import {CascadeSelect, createTreeCollection} from 'ui-ingredients';
  const collection = createTreeCollection({
    rootNode: {value: 'World', children: [
      {value: 'Japan', children: [{value: 'Tokyo'}, {value: 'Osaka'}]},
      {value: 'France', children: [{value: 'Paris'}]},
    ]},
    nodeToString: node => node.value,
  });
</script>

<CascadeSelect.Root {collection} name="city" lazyMount keepMounted={false}>
  {#snippet children(api)}
    <CascadeSelect.Label>Destination</CascadeSelect.Label>
    <CascadeSelect.Control>
      <CascadeSelect.Trigger>
        <CascadeSelect.ValueText placeholder="Choose a city" />
        <CascadeSelect.Indicator>▾</CascadeSelect.Indicator>
      </CascadeSelect.Trigger>
      <CascadeSelect.ClearTrigger>Clear</CascadeSelect.ClearTrigger>
    </CascadeSelect.Control>
    <CascadeSelect.HiddenInput />
    <CascadeSelect.Positioner>
      <CascadeSelect.Content>
        {#each [collection.rootNode, ...api().highlightedItems] as parent, depth}
          {@const path = collection.getIndexPath(api().highlightedValue.slice(0, depth))}
          {#if collection.isBranchNode(parent)}
            <CascadeSelect.List indexPath={path}>
              {#each collection.getNodeChildren(parent) as child, index}
                <CascadeSelect.Item indexPath={[...path, index]}>
                  <CascadeSelect.ItemText>{child.value}</CascadeSelect.ItemText>
                  <CascadeSelect.ItemIndicator>✓</CascadeSelect.ItemIndicator>
                </CascadeSelect.Item>
              {/each}
            </CascadeSelect.List>
          {/if}
        {/each}
      </CascadeSelect.Content>
    </CascadeSelect.Positioner>
  {/snippet}
</CascadeSelect.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {
	createPresence,
	type PresenceStrategyProps,
} from '../Presence/createPresence.svelte.js';
import {setPresenceContext} from '../Presence/PresenceContext.svelte.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {setCascadeSelectContext} from './CascadeSelectContext.svelte.js';
import {
	type CreateCascadeSelectProps,
	type CreateCascadeSelectReturn,
	createCascadeSelect,
} from './createCascadeSelect.svelte.js';

export interface CascadeSelectProps
	extends Merge<
			HtmlIngredientProps<'div', HTMLDivElement, CreateCascadeSelectReturn>,
			SetOptional<CreateCascadeSelectProps, 'id'>
		>,
		PresenceStrategyProps {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: CascadeSelectProps = $props();

let createCascadeSelectPropKeys = defineKeyset<CreateCascadeSelectProps>()([
	'allowParentSelection',
	'closeOnSelect',
	'collection',
	'defaultOpen',
	'defaultValue',
	'defaultHighlightedValue',
	'disabled',
	'formatValue',
	'form',
	'highlightedValue',
	'highlightTrigger',
	'id',
	'ids',
	'invalid',
	'loopFocus',
	'multiple',
	'name',
	'onFocusOutside',
	'onHighlightChange',
	'onInteractOutside',
	'onOpenChange',
	'onPointerDownOutside',
	'onValueChange',
	'open',
	'positioning',
	'readOnly',
	'required',
	'scrollToIndexFn',
	'value',
]);

let [createCascadeSelectProps, cascadeSelectProps] = $derived(
	splitProps(props, createCascadeSelectPropKeys),
);

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, localProps] = $derived(
	splitProps(cascadeSelectProps, presenceStrategyPropKeys),
);

let id = $props.id();
let cascadeSelect = createCascadeSelect(() => ({
	id,
	...createCascadeSelectProps,
}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: cascadeSelect().open,
}));

let mergedProps = $derived(
	mergeProps(cascadeSelect().getRootProps(), localProps),
);

setCascadeSelectContext(cascadeSelect);
setPresenceContext(presence);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, cascadeSelect)}
{:else}
	<div bind:this={ref} {...mergedProps}>
		{@render children?.(cascadeSelect)}
	</div>
{/if}
