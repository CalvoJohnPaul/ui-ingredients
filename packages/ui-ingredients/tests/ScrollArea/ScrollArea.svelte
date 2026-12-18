<script lang="ts">
import {ScrollArea} from '@lib/ScrollArea/index.js';
</script>

<ScrollArea.Root style="height:120px;width:240px">
	<ScrollArea.Viewport style="height:120px">
		<ScrollArea.Content>
			{#each Array.from({length: 40}) as _, i}
				<p>Line {i + 1}</p>
			{/each}
		</ScrollArea.Content>
	</ScrollArea.Viewport>
	<ScrollArea.Scrollbar orientation="vertical">
		<ScrollArea.Thumb />
	</ScrollArea.Scrollbar>
</ScrollArea.Root>
