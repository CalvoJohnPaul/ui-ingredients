<script lang="ts">
import {Checkbox} from '@lib/Checkbox/index.js';
</script>

<form>
	<Checkbox.Root name="updates" defaultChecked>
		<Checkbox.Control>
			<Checkbox.Indicator>Yes</Checkbox.Indicator>
		</Checkbox.Control>
		<Checkbox.Label>Updates</Checkbox.Label>
		<Checkbox.HiddenInput />
	</Checkbox.Root>
	<Checkbox.Root
		disabled
		ids={{label: 'locked-label', hiddenInput: 'locked-input'}}
	>
		<Checkbox.Label>Locked</Checkbox.Label>
		<Checkbox.HiddenInput />
	</Checkbox.Root>
	<button type="reset">Reset</button>
</form>
