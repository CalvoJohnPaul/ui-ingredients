<script lang="ts">
import {EnvironmentProvider} from '@lib/EnvironmentProvider/index.js';
import {Alert} from '@lib/Alert/index.js';
let host = $state<HTMLElement>();
const ids = {root: 'notice', title: 'inside', description: 'outside'};
</script>

<section bind:this={host}>
	{#if host}
		<EnvironmentProvider rootNode={host}>
			<Alert.Root {ids}><Alert.Title>Inside</Alert.Title></Alert.Root>
		</EnvironmentProvider>
	{/if}
</section>
<p id="outside">Unrelated text</p>
