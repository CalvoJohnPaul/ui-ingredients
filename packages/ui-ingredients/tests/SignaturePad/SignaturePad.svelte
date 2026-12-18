<script lang="ts">
import {SignaturePad} from '@lib/SignaturePad/index.js';
</script>

<SignaturePad.Root>
	{#snippet children(api)}
		<SignaturePad.Label>Signature</SignaturePad.Label>
		<SignaturePad.Control style="width:320px;height:160px">
			<SignaturePad.Segment>
				{#each api().paths as path}
					<SignaturePad.SegmentPath {path} />
				{/each}
				<SignaturePad.CurrentSegmentPath />
			</SignaturePad.Segment>
			<SignaturePad.ClearTrigger>Clear</SignaturePad.ClearTrigger>
		</SignaturePad.Control>
		<output>{api().paths.length}</output>
	{/snippet}
</SignaturePad.Root>
