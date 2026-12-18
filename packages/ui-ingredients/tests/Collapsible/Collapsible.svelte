<script lang="ts">
import {Collapsible} from '@lib/Collapsible/index.js';
</script>

<Collapsible.Root lazyMount keepMounted={false}>
	<Collapsible.Trigger data-testid="toggle">Details</Collapsible.Trigger>
	<Collapsible.Content data-testid="panel">
		More information
	</Collapsible.Content>
</Collapsible.Root>
