<script lang="ts">
import {ToggleGroup} from '@lib/ToggleGroup/index.js';
</script>

<ToggleGroup.Root multiple defaultValue={['bold']}>
	<ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
	<ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
</ToggleGroup.Root>
