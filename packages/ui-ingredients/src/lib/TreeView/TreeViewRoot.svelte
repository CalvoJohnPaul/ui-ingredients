<!--
@component
Displays hierarchical data. Each index path identifies a node within the collection.

```svelte
<script lang="ts">
  import {TreeView, createTreeCollection} from 'ui-ingredients';
  type Entry = {name: string; children?: Entry[]};
  const file = {name: 'Notes'};
  const folder = {name: 'Files', children: [file]};
  const collection = createTreeCollection<Entry>({
    rootNode: {name: 'root', children: [folder]},
    nodeToValue: node => node.name,
    nodeToString: node => node.name,
  });
</script>

<TreeView.Root {collection}>
  <TreeView.Label>Documents</TreeView.Label>
  <TreeView.Tree>
    <TreeView.Branch node={folder} indexPath={[0]}>
      <TreeView.BranchControl>
        <TreeView.BranchText>Files</TreeView.BranchText>
      </TreeView.BranchControl>
      <TreeView.BranchContent>
        <TreeView.Item node={file} indexPath={[0, 0]}>
          <TreeView.ItemText>Notes</TreeView.ItemText>
        </TreeView.Item>
      </TreeView.BranchContent>
    </TreeView.Branch>
  </TreeView.Tree>
</TreeView.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import type {PresenceStrategyProps} from '../Presence/createPresence.svelte.js';
import {setPresenceStrategyPropsContext} from '../Presence/PresenceContext.svelte.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateTreeViewProps,
	type CreateTreeViewReturn,
	createTreeView,
} from './createTreeView.svelte.js';
import {setTreeViewContext} from './TreeViewContext.svelte.js';

export interface TreeViewProps
	extends Merge<
			HtmlIngredientProps<'div', HTMLDivElement, CreateTreeViewReturn>,
			SetOptional<CreateTreeViewProps, 'id'>
		>,
		PresenceStrategyProps {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: TreeViewProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, treeviewProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let createTreeViewPropKeys = defineKeyset<CreateTreeViewProps>()([
	'collection',
	'ids',
	'expandedValue',
	'defaultExpandedValue',
	'selectedValue',
	'defaultSelectedValue',
	'defaultCheckedValue',
	'checkedValue',
	'defaultFocusedValue',
	'focusedValue',
	'selectionMode',
	'onExpandedChange',
	'onSelectionChange',
	'onFocusChange',
	'onCheckedChange',
	'canRename',
	'onRenameStart',
	'onBeforeRename',
	'onRenameComplete',
	'onLoadChildrenComplete',
	'onLoadChildrenError',
	'expandOnClick',
	'typeahead',
	'loadChildren',
	'scrollToIndexFn',
	'id',
	'translations',
]);

let [createTreeViewProps, localProps] = $derived(
	splitProps(treeviewProps, createTreeViewPropKeys),
);

let id = $props.id();
let treeView = createTreeView(() => ({id, ...createTreeViewProps}));
let mergedProps = $derived(mergeProps(treeView().getRootProps(), localProps));

setTreeViewContext(treeView);
setPresenceStrategyPropsContext(() => presenceStrategyProps);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, treeView)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(treeView)}</div>
{/if}
