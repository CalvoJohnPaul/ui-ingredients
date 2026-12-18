<script lang="ts">
import {Clipboard} from '@lib/Clipboard/index.js';
</script>

<Clipboard.Root value="Sample text">
	<Clipboard.Label>Message</Clipboard.Label>
	<Clipboard.Control>
		<Clipboard.Input />
		<Clipboard.Trigger>
			<Clipboard.Indicator>
				{#snippet children(api)}
					{api().copied ? 'Copied' : 'Copy'}
				{/snippet}
			</Clipboard.Indicator>
		</Clipboard.Trigger>
	</Clipboard.Control>
</Clipboard.Root>
