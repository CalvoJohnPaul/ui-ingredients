<script lang="ts">
import {Dialog} from '@lib/Dialog/index.js';
import {Portal} from '@lib/Portal/index.js';
let open = $state(false);
let saved = $state('');
</script>

<Dialog.Root
	{open}
	onOpenChange={(d) => (open = d.open)}
	lazyMount
	keepMounted={false}
	closeOnEscape={false}
>
	<Dialog.Trigger data-testid="toggle">
		{#snippet asChild(props)}
			<button type="button" {...props()}>Open</button>
		{/snippet}
	</Dialog.Trigger>
	<Portal>
		<Dialog.Backdrop />
		<Dialog.Positioner>
			<Dialog.Content data-testid="panel">
				<Dialog.Title>Save changes</Dialog.Title>
				<Dialog.Description>Review the draft</Dialog.Description>
				<form
					onsubmit={(e) => {
						e.preventDefault();
						saved = String(new FormData(e.currentTarget).get('title'));
						open = false;
					}}
				>
					<input aria-label="Draft title" name="title" required>
					<button type="submit">Save</button>
				</form>
				<Dialog.CloseTrigger data-testid="close">Close</Dialog.CloseTrigger>
			</Dialog.Content>
		</Dialog.Positioner>
	</Portal>
</Dialog.Root>
<output>{saved}</output>
