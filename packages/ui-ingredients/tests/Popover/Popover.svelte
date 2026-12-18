<script lang="ts">
import {Popover} from '@lib/Popover/index.js';
</script>

<Popover.Root lazyMount keepMounted={false} closeOnEscape={false}>
	<Popover.Trigger data-testid="toggle">Open</Popover.Trigger>

	<Popover.Positioner>
		<Popover.Content data-testid="panel">
			<Popover.Title>Save changes</Popover.Title>
			<Popover.Description>Review the draft</Popover.Description>
			<Popover.CloseTrigger data-testid="close">Close</Popover.CloseTrigger>
		</Popover.Content>
	</Popover.Positioner>
</Popover.Root>
