<script lang="ts">
import {Progress} from '@lib/Progress/index.js';
let value = $state<number | null>(50);
</script>

<Progress.Root {value} min={0} max={200}>
	<Progress.Label>Uploading</Progress.Label>
	<Progress.Track><Progress.Range /></Progress.Track>
	<Progress.Circle>
		<Progress.CircleTrack />
		<Progress.CircleRange />
	</Progress.Circle>
	<Progress.ValueText />
</Progress.Root>
<button type="button" onclick={() => (value = 200)}>Complete</button>
<button type="button" onclick={() => (value = null)}>Unknown</button>
