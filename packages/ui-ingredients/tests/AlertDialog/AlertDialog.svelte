<script lang="ts">
import {AlertDialog} from '@lib/AlertDialog/index.js';
</script>

<AlertDialog.Root lazyMount keepMounted={false} closeOnEscape={false}>
	<AlertDialog.Trigger data-testid="toggle">Open</AlertDialog.Trigger>
	<AlertDialog.Backdrop />
	<AlertDialog.Positioner>
		<AlertDialog.Content data-testid="panel">
			<AlertDialog.Title>Save changes</AlertDialog.Title>
			<AlertDialog.Description>Review the draft</AlertDialog.Description>
			<AlertDialog.CloseTrigger data-testid="close">
				Close
			</AlertDialog.CloseTrigger>
		</AlertDialog.Content>
	</AlertDialog.Positioner>
</AlertDialog.Root>
