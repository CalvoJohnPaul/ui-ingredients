<script lang="ts">
import {PinInput} from '@lib/PinInput/index.js';
let code = $state('');
</script>

<PinInput.Root
	count={4}
	type="numeric"
	onValueComplete={(d) => (code = d.valueAsString)}
>
	<PinInput.Label>Code</PinInput.Label>
	<PinInput.HiddenInput />
	<PinInput.Control>
		{#each [0, 1, 2, 3] as index}
			<PinInput.Input {index} />
		{/each}
	</PinInput.Control>
</PinInput.Root>
<output>{code}</output>
