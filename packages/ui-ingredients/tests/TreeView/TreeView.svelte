<script lang="ts">
import {TreeView} from '@lib/TreeView/index.js';
import {createTreeCollection} from '@lib';
interface Entry {
	name: string;
	children?: Entry[];
}
const file = {name: 'Notes'};
const folder = {name: 'Files', children: [file]};
const collection = createTreeCollection<Entry>({
	rootNode: {name: 'root', children: [folder]},
	nodeToValue: (n) => n.name,
	nodeToString: (n) => n.name,
});
</script>

<TreeView.Root {collection} lazyMount keepMounted={false}>
	<TreeView.Tree>
		<TreeView.Branch node={folder} indexPath={[0]}>
			<TreeView.BranchControl data-testid="toggle">
				<TreeView.BranchText>Files</TreeView.BranchText>
			</TreeView.BranchControl>
			<TreeView.BranchContent data-testid="panel">
				<TreeView.Item node={file} indexPath={[0, 0]}>
					<TreeView.ItemText>Notes</TreeView.ItemText>
				</TreeView.Item>
			</TreeView.BranchContent>
		</TreeView.Branch>
	</TreeView.Tree>
</TreeView.Root>
