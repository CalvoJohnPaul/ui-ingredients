<script lang="ts">
import {Accordion} from '@lib/Accordion/index.js';

const params = new URLSearchParams(location.search);
const initial = params.has('open') ? ['one'] : [];
let value = $state(initial);
let focused = $state<string | null>(null);
let exits = $state(0);
</script>

{#if params.has('controlled')}
	<button
		type="button"
		onclick={() => {
			value = ['three'];
		}}
	>
		Select third
	</button>
{/if}

<Accordion.Root
	id="example"
	data-exits={exits}
	data-value={value.join(',')}
	data-focused={focused}
	{...params.has('controlled') ? {value} : {defaultValue: initial}}
	multiple={params.has('multiple')}
	collapsible={params.has('collapsible')}
	disabled={params.has('disabled')}
	orientation={params.has('horizontal') ? 'horizontal' : 'vertical'}
	lazyMount={params.has('lazy-mount') || undefined}
	keepMounted={params.has('unmount') ? false : undefined}
	animateOnMount={params.has('skip-initial') ? false : undefined}
	onExitComplete={() => exits++}
	onValueChange={(detail) => {
		value = detail.value;
	}}
	onFocusChange={(detail) => {
		focused = detail.value;
	}}
>
	{#each ['one', 'two', 'three'] as item}
		<Accordion.Item
			value={item}
			disabled={item === 'two' && params.has('disable-second')
				? true
				: undefined}
		>
			<Accordion.ItemTrigger>{item}</Accordion.ItemTrigger>
			<Accordion.ItemContent>Panel {item}</Accordion.ItemContent>
		</Accordion.Item>
	{/each}
</Accordion.Root>
