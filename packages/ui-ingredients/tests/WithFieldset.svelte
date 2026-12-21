<script lang="ts">
import {Fieldset} from '@lib/Fieldset/index.js';
import type {Component} from 'svelte';

let {Fixture}: {Fixture: Component} = $props();
let disabled = $state(true);
</script>

<button type="button" onclick={() => (disabled = !disabled)}>
	Toggle fieldset
</button>
<Fieldset.Root {disabled}>
	{#snippet asChild(props)}
		<!-- Native fieldset disabling would mask missing context integration. -->
		<div {...props()}>
			<Fixture />
		</div>
	{/snippet}
</Fieldset.Root>
