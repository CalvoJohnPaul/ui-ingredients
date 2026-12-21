<script lang="ts">
import {FloatingPanel} from '@lib/FloatingPanel/index.js';
</script>

<FloatingPanel.Root lazyMount keepMounted={false}>
	<FloatingPanel.Trigger data-testid="toggle">Open</FloatingPanel.Trigger>
	<FloatingPanel.Positioner>
		<FloatingPanel.Content data-testid="panel">
			<FloatingPanel.Header>
				<FloatingPanel.Title>Draft</FloatingPanel.Title>
				<FloatingPanel.Control>
					<FloatingPanel.StageTrigger
						stage="maximized"
						aria-label="Expand window"
					>
						Expand
					</FloatingPanel.StageTrigger>
					<FloatingPanel.StageTrigger stage="default">
						Restore
					</FloatingPanel.StageTrigger>
					<FloatingPanel.CloseTrigger data-testid="close">
						Close
					</FloatingPanel.CloseTrigger>
				</FloatingPanel.Control>
			</FloatingPanel.Header>
			<FloatingPanel.Body>Text</FloatingPanel.Body>
		</FloatingPanel.Content>
	</FloatingPanel.Positioner>
</FloatingPanel.Root>
