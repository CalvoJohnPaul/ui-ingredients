<script lang="ts">
import {HoverCard} from '@lib/HoverCard/index.js';
</script>

<HoverCard.Root openDelay={0} closeDelay={0} lazyMount keepMounted={false}>
	<HoverCard.Trigger data-testid="toggle" href="#profile">
		Profile
	</HoverCard.Trigger>
	<HoverCard.Positioner>
		<HoverCard.Content data-testid="panel">Ada Lovelace</HoverCard.Content>
	</HoverCard.Positioner>
</HoverCard.Root>
