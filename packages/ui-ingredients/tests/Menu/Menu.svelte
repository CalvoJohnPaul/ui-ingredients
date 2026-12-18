<script lang="ts">
import {Menu} from '@lib/Menu/index.js';
let choice = $state('');
</script>

<Menu.Root lazyMount keepMounted={false} onSelect={(d) => (choice = d.value)}>
	<Menu.Trigger data-testid="toggle">Actions</Menu.Trigger>
	<Menu.Positioner>
		<Menu.Content data-testid="panel">
			<Menu.Item value="delete" disabled>Delete</Menu.Item>
			<Menu.Item value="save">Save</Menu.Item>
		</Menu.Content>
	</Menu.Positioner>
</Menu.Root>
<output>{choice}</output>
