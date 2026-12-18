<script lang="ts">
import {Drawer} from '@lib/Drawer/index.js';
</script>

<Drawer.Root lazyMount keepMounted={false} closeOnEscape={false}>
	<Drawer.Trigger data-testid="toggle">Open</Drawer.Trigger>
	<Drawer.Backdrop />
	<Drawer.Positioner>
		<Drawer.Content data-testid="panel">
			<Drawer.Title>Save changes</Drawer.Title>
			<Drawer.Description>Review the draft</Drawer.Description>
			<Drawer.CloseTrigger data-testid="close">Close</Drawer.CloseTrigger>
		</Drawer.Content>
	</Drawer.Positioner>
</Drawer.Root>
