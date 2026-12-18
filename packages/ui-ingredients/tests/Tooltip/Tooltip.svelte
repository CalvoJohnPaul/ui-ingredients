<script lang="ts">
import {Tooltip} from '@lib/Tooltip/index.js';
</script>

<Tooltip.Root openDelay={0} closeDelay={0} lazyMount keepMounted={false}>
	<Tooltip.Trigger data-testid="toggle">Profile</Tooltip.Trigger>
	<Tooltip.Positioner>
		<Tooltip.Content data-testid="panel">Ada Lovelace</Tooltip.Content>
	</Tooltip.Positioner>
</Tooltip.Root>
