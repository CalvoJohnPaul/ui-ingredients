<script lang="ts">
import {createHotkey, EnvironmentProvider} from '@lib';
import CreateHotkey from './createHotkey.svelte';

let {rootNode, onTrigger}: {rootNode?: ShadowRoot; onTrigger?: () => void} =
	$props();
let count = $state(0);
let mounted = $state(true);
let enabled = $state(true);
let shortcut = $state('Mod+K');
let target = $state<HTMLButtonElement | null>(null);

const listener = $derived({
	enabled: Boolean(onTrigger),
	action: () => onTrigger?.(),
});

createHotkey(() => ({
	...listener,
	hotkey: shortcut,
	enabled: listener.enabled && enabled,
}));
createHotkey(() => ({...listener, hotkey: 'G > H'}));
createHotkey(() => ({...listener, hotkey: 'X', target: () => target}));
createHotkey(() => ({
	...listener,
	hotkey: 'J',
	enableOnFormTags: ['input'],
	preventDefault: false,
}));
</script>

{#if onTrigger}
	<button type="button" onclick={() => (enabled = !enabled)}>Toggle</button>
	<button type="button" onclick={() => (shortcut = 'Mod+L')}>Rebind</button>
	<button type="button" bind:this={target}>Target</button>
	<input aria-label="Editor">
{:else}
	<EnvironmentProvider {rootNode}>
		{#if mounted}
			<CreateHotkey onTrigger={() => count++} />
		{/if}
	</EnvironmentProvider>
	<button type="button" onclick={() => (mounted = !mounted)}>
		Mount or unmount
	</button>
	<output>{count}</output>
{/if}
