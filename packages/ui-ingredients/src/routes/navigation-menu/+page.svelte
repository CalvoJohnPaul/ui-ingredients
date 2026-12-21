<script lang="ts">
import {NavigationMenu} from '@lib';
import ChevronDownIcon from '../@icons/ChevronDownIcon.svelte';

const groups = [
	{
		title: 'Inputs',
		links: ['Date Input', 'Number Input'],
	},
	{
		title: 'Overlays',
		links: ['Dialog', 'Popover'],
	},
];
</script>

<NavigationMenu.Root aria-label="Components">
	<NavigationMenu.List>
		{#each groups as group}
			<NavigationMenu.Item value={group.title}>
				<NavigationMenu.Trigger
					>{group.title}<ChevronDownIcon
						style="width:16px;height:16px;"
					/></NavigationMenu.Trigger
				>
			</NavigationMenu.Item>
		{/each}
		<NavigationMenu.Item value="tabs"
			><NavigationMenu.Link href="#" onclick={(event) => event.preventDefault()}
				>Tabs</NavigationMenu.Link
			></NavigationMenu.Item
		>
	</NavigationMenu.List>
	<NavigationMenu.ViewportPositioner>
		<NavigationMenu.Viewport>
			<NavigationMenu.Arrow />
			{#each groups as group}
				<NavigationMenu.Content value={group.title}>
					{#each group.links as title}
						<NavigationMenu.Link
							href="#"
							onclick={(event) => event.preventDefault()}
							>{title}</NavigationMenu.Link
						>
					{/each}
				</NavigationMenu.Content>
			{/each}
		</NavigationMenu.Viewport>
	</NavigationMenu.ViewportPositioner>
</NavigationMenu.Root>
