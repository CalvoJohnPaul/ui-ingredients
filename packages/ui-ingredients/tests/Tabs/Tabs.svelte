<script lang="ts">
import {Tabs} from '@lib/Tabs/index.js';
const tabs = ['Profile', 'Billing', 'Security'];
</script>

<Tabs.Root defaultValue="Profile" activationMode="manual">
	<Tabs.List>
		{#each tabs as name}
			<Tabs.Trigger value={name} disabled={name === 'Billing'}>
				{name}
			</Tabs.Trigger>
		{/each}
	</Tabs.List>
	{#each tabs as name}
		<Tabs.Content value={name}>{name} settings</Tabs.Content>
	{/each}
</Tabs.Root>
