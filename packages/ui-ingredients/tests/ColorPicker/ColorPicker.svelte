<script lang="ts">
import {ColorPicker} from '@lib/ColorPicker/index.js';
</script>

<ColorPicker.Root lazyMount keepMounted={false}>
	<ColorPicker.Label>Color</ColorPicker.Label>
	<ColorPicker.Control>
		<ColorPicker.ChannelInput channel="hex" />
		<ColorPicker.Trigger aria-label="Choose color" data-testid="toggle"
			>Choose</ColorPicker.Trigger
		>
	</ColorPicker.Control>
	<ColorPicker.Positioner>
		<ColorPicker.Content data-testid="panel">
			<ColorPicker.Area>
				<ColorPicker.AreaBackground />
				<ColorPicker.AreaThumb />
			</ColorPicker.Area>
		</ColorPicker.Content>
	</ColorPicker.Positioner>
</ColorPicker.Root>
