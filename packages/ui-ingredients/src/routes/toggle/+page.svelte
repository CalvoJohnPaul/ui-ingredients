<script lang="ts">
import {Toggle} from '@lib';

let pressed = $state(false);

$inspect({pressed});
</script>

<Toggle.Root
	{pressed}
	onPressedChange={(value) => {
    pressed = value;
  }}
>
	{#snippet children(api)}
		{#if api().pressed}
			Pressed
		{:else}
			Press
		{/if}
	{/snippet}
</Toggle.Root>
