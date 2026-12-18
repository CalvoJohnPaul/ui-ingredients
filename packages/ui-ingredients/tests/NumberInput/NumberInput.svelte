<script lang="ts">
import {NumberInput} from '@lib/NumberInput/index.js';
</script>

<NumberInput.Root defaultValue="2" min={0} max={6} step={2}>
	<NumberInput.Label>Count</NumberInput.Label>
	<NumberInput.Input />
	<NumberInput.IncrementTrigger>More</NumberInput.IncrementTrigger>
	<NumberInput.DecrementTrigger>Less</NumberInput.DecrementTrigger>
</NumberInput.Root>
