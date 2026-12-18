<script lang="ts">
import {Portal, PortalProvider} from '@lib/Portal/index.js';
let container = $state<HTMLElement>();
let visible = $state(true);
</script>

<aside bind:this={container}></aside>
<main>
	{#if container}
		<PortalProvider {container}>
			{#if visible}
				<Portal>Portaled</Portal>
				<Portal disabled>Inline</Portal>
			{/if}
		</PortalProvider>
	{/if}
	<button type="button" onclick={() => (visible = false)}>Remove</button>
</main>
