<script lang="ts">
import {FocusTrap} from '@lib/FocusTrap/index.js';
let active = $state(false);
</script>

<button type="button" onclick={() => (active = true)}>Start</button>
{#if active}
	<FocusTrap>
		<button type="button">First</button>
		<button type="button" disabled>Disabled</button>
		<button type="button" onclick={() => (active = false)}>Last</button>
	</FocusTrap>
{/if}
<button type="button">Outside</button>
