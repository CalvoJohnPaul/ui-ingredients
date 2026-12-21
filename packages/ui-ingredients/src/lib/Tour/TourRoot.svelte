<!--
@component
Walks users through a sequence of tips. Render the actions for the current step.

```svelte
<script lang="ts">
  import {Tour, type TourStepDetails} from 'ui-ingredients';
  const steps: TourStepDetails[] = [
    {type: 'dialog', title: 'Welcome', description: 'Explore your workspace.',
      actions: [{label: 'Next', action: 'next'}]},
    {type: 'dialog', title: 'Ready', description: 'Create your first project.'},
  ];
</script>

<Tour.Root {steps}>
  {#snippet children(api)}
    <Tour.Trigger>Start</Tour.Trigger>
    <Tour.Positioner>
      <Tour.Content>
        <Tour.Title />
        <Tour.Description />
        {#each api().step?.actions ?? [] as action}
          <Tour.ActionTrigger {action}>{action.label}</Tour.ActionTrigger>
        {/each}
        <Tour.CloseTrigger>Close</Tour.CloseTrigger>
      </Tour.Content>
    </Tour.Positioner>
  {/snippet}
</Tour.Root>
```
-->
<script lang="ts" module>
import type {Snippet} from 'svelte';
import type {SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {
	createPresence,
	type PresenceStrategyProps,
} from '../Presence/createPresence.svelte.js';
import {
	setPresenceContext,
	setPresenceStrategyPropsContext,
} from '../Presence/PresenceContext.svelte.js';
import {splitProps} from '../splitProps.js';
import type {Accessor} from '../types.js';
import {
	type CreateTourProps,
	type CreateTourReturn,
	createTour,
} from './createTour.svelte.js';
import {setTourContext} from './TourContext.svelte.js';

export interface TourProps
	extends SetOptional<CreateTourProps, 'id'>,
		PresenceStrategyProps {
	children?: Snippet<[Accessor<CreateTourReturn>]>;
}
</script>

<script lang="ts">
let {children, ...props}: TourProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, createTourProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let id = $props.id();
let tour = createTour(() => ({id, ...createTourProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: tour().open,
}));

setTourContext(tour);
setPresenceContext(presence);
setPresenceStrategyPropsContext(() => presenceStrategyProps);
</script>

{@render children?.(tour)}
