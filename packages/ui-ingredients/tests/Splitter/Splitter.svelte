<script lang="ts">
import {Splitter} from '@lib/Splitter/index.js';
</script>

<Splitter.Root
	panels={[
		{id: 'left', minSize: 25},
		{id: 'right', minSize: 25},
	]}
	defaultSize={[50, 50]}
	keyboardResizeBy={5}
>
	<Splitter.Panel id="left">List</Splitter.Panel>
	<Splitter.ResizeTrigger id="left:right" />
	<Splitter.Panel id="right">Details</Splitter.Panel>
</Splitter.Root>
