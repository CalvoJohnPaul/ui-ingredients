<script lang="ts">
import {NavigationMenu} from '@lib';

const params = new URLSearchParams(location.search);
const viewport = params.has('viewport');
const lazy = params.has('lazy');
let exits = $state(0);
</script>

{#snippet panel()}
	<NavigationMenu.Content
		value="products"
		lazyMount={lazy}
		keepMounted={!lazy}
		onExitComplete={() => exits++}
	>
		<NavigationMenu.Link href="#analytics">Analytics</NavigationMenu.Link>
		<NavigationMenu.Link href="#reports" closeOnClick={false}
			>Reports</NavigationMenu.Link
		>
	</NavigationMenu.Content>
{/snippet}
<NavigationMenu.Root
	aria-label="Main"
	disableHoverTrigger={!params.has('hover')}
>
	<NavigationMenu.List>
		<NavigationMenu.Item value="products">
			<NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
			{#if !viewport}
				{@render panel()}
			{/if}
		</NavigationMenu.Item>
		<NavigationMenu.Item value="disabled" disabled>
			<NavigationMenu.Trigger>Disabled</NavigationMenu.Trigger>
			<NavigationMenu.Content>Unavailable</NavigationMenu.Content>
		</NavigationMenu.Item>
		<NavigationMenu.Item value="pricing">
			<NavigationMenu.Link href="#pricing" current>Pricing</NavigationMenu.Link>
		</NavigationMenu.Item>
		{#if viewport}
			<NavigationMenu.Item value="company">
				<NavigationMenu.Trigger>Company</NavigationMenu.Trigger>
			</NavigationMenu.Item>
		{/if}
	</NavigationMenu.List>
	{#if viewport}
		<NavigationMenu.ViewportPositioner>
			<NavigationMenu.Viewport>
				{@render panel()}
				<NavigationMenu.Content value="company">
					<NavigationMenu.Link href="#about">About</NavigationMenu.Link>
				</NavigationMenu.Content>
			</NavigationMenu.Viewport>
		</NavigationMenu.ViewportPositioner>
	{/if}
</NavigationMenu.Root>
<output>Exits: {exits}</output>
