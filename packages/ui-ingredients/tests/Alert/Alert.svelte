<script lang="ts">
import {Alert} from '@lib/Alert/index.js';
let offline = $state(true);
</script>

<Alert.Root
	ids={{root: 'warning', title: 'warning-title', description: 'warning-detail'}}
>
	<Alert.Title>Connection lost</Alert.Title>
	{#if offline}
		<Alert.Description>Retry later</Alert.Description>
	{/if}
</Alert.Root>
<button type="button" onclick={() => (offline = false)}>Reconnect</button>
