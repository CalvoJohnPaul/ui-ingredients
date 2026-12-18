<script lang="ts">
import {Presence} from '@lib/Presence/index.js';
let present = $state(location.search === '?open');
let exits = $state(0);
let entries = $state(0);
</script>

<button type="button" data-testid="toggle" onclick={() => (present = !present)}>
	Toggle
</button>
<Presence
	data-testid="panel"
	class="presence"
	{present}
	lazyMount
	keepMounted={false}
	animateOnMount={false}
	onEnterComplete={() => entries++}
	onExitComplete={() => exits++}
>
	Details
</Presence>
<output data-entries={entries}>{exits}</output>
