<script lang="ts">
import {NumberInput} from '@lib/NumberInput/index.js';
</script>

<NumberInput.Root defaultValue="2" min={0} max={6} step={2}>
	<NumberInput.Label>Count</NumberInput.Label>
	<NumberInput.Input />
	<NumberInput.IncrementTrigger aria-label="More"
		>More</NumberInput.IncrementTrigger
	>
	<NumberInput.DecrementTrigger aria-label="Less"
		>Less</NumberInput.DecrementTrigger
	>
</NumberInput.Root>
