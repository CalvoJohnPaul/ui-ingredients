<!--
@component
Guides users through a sequence of steps and displays content when finished.

```svelte
<script lang="ts">
  import {Steps} from 'ui-ingredients';
</script>

<Steps.Root count={2}>
  <Steps.List>
    {#each ['Profile', 'Review'] as name, index}
      <Steps.Item {index}><Steps.Trigger>{name}</Steps.Trigger></Steps.Item>
    {/each}
  </Steps.List>
  <Steps.Content index={0}>Enter name</Steps.Content>
  <Steps.Content index={1}>Confirm name</Steps.Content>
  <Steps.CompletedContent>Finished</Steps.CompletedContent>
  <Steps.PrevTrigger>Back</Steps.PrevTrigger>
  <Steps.NextTrigger>Next</Steps.NextTrigger>
</Steps.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import type {PresenceStrategyProps} from '../Presence/createPresence.svelte.js';
import {setPresenceStrategyPropsContext} from '../Presence/PresenceContext.svelte.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateStepsProps,
	type CreateStepsReturn,
	createSteps,
} from './createSteps.svelte.js';
import {setStepsContext} from './StepsContext.svelte.js';

export interface StepsProps
	extends Merge<
			HtmlIngredientProps<'div', HTMLDivElement, CreateStepsReturn>,
			SetOptional<CreateStepsProps, 'id'>
		>,
		PresenceStrategyProps {}
</script>

<script lang="ts">
let {ref = $bindable(null), asChild, children, ...props}: StepsProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, stepsProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let createStepsPropKeys = defineKeyset<CreateStepsProps>()([
	'ids',
	'step',
	'defaultStep',
	'onStepChange',
	'onStepComplete',
	'linear',
	'orientation',
	'count',
	'isStepValid',
	'isStepSkippable',
	'onStepInvalid',
	'id',
]);

let [createStepsProps, localProps] = $derived(
	splitProps(stepsProps, createStepsPropKeys),
);

let id = $props.id();
let steps = createSteps(() => ({id, ...createStepsProps}));
let mergedProps = $derived(mergeProps(steps().getRootProps(), localProps));

setStepsContext(steps);
setPresenceStrategyPropsContext(() => presenceStrategyProps);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, steps)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(steps)}</div>
{/if}
