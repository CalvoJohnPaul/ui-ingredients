<script lang="ts">
import {ChevronDownIcon} from '@untitled-theme/icons-svelte';
import {NavigationMenu} from 'ui-ingredients';

const groups = [
	{
		title: 'Components',
		links: [
			{
				title: 'Combobox',
				description: 'Filter and select from a list.',
			},
			{
				title: 'Date Picker',
				description: 'Choose a date from a calendar.',
			},
			{
				title: 'Dialog',
				description: 'Open a focused task or message.',
			},
		],
	},
	{
		title: 'Utilities',
		links: [
			{
				title: 'createAsyncList',
				description: 'Load and filter remote data.',
			},
			{
				title: 'createHotkey',
				description: 'Register keyboard shortcuts.',
			},
		],
	},
];
const trigger =
	'group flex h-10 items-center gap-1 rounded px-2 text-sm font-semibold motion-safe:transition-colors hover:bg-neutral-100 ui-open:bg-neutral-100 dark:hover:bg-neutral-800 dark:ui-open:bg-neutral-800 sm:px-3';
</script>

<NavigationMenu.Root
	aria-label="Explore the library"
	class="relative mx-auto w-fit"
>
	<NavigationMenu.List class="flex items-center gap-1">
		{#each groups as group}
			<NavigationMenu.Item value={group.title}>
				<NavigationMenu.Trigger class={trigger}>
					{group.title}
					<ChevronDownIcon
						class="size-4 motion-safe:transition-transform motion-safe:duration-200 ui-group-open:rotate-180"
					/>
				</NavigationMenu.Trigger>
			</NavigationMenu.Item>
		{/each}
		<NavigationMenu.Item value="docs">
			<NavigationMenu.Link
				href="#"
				onclick={(event) => event.preventDefault()}
				class={trigger}
				>Docs</NavigationMenu.Link
			>
		</NavigationMenu.Item>
	</NavigationMenu.List>
	<NavigationMenu.ViewportPositioner
		class="absolute start-0 top-full z-10 w-full pt-3"
	>
		<NavigationMenu.Viewport
			class="relative rounded border border-neutral-200 bg-white p-2 motion-safe:ui-open:animate-popover-in-bottom motion-safe:ui-closed:animate-popover-out-bottom dark:border-neutral-800 dark:bg-neutral-900"
		>
			<NavigationMenu.Arrow
				class="pointer-events-none absolute -top-px left-[calc(var(--trigger-x)+var(--trigger-width)/2-1px)] size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border-t border-l border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
			/>
			{#each groups as group}
				<NavigationMenu.Content value={group.title}>
					{#each group.links as link}
						<NavigationMenu.Link
							href="#"
							onclick={(event) => event.preventDefault()}
							class="block rounded px-3 py-2 hover:bg-neutral-50 focus-visible:bg-neutral-50 dark:hover:bg-neutral-800 dark:focus-visible:bg-neutral-800"
						>
							<span class="block text-sm font-semibold">{link.title}</span>
							<span class="text-sm text-neutral-500 dark:text-neutral-400"
								>{link.description}</span
							>
						</NavigationMenu.Link>
					{/each}
				</NavigationMenu.Content>
			{/each}
		</NavigationMenu.Viewport>
	</NavigationMenu.ViewportPositioner>
</NavigationMenu.Root>
