<script lang="ts">
import {Switch} from '@lib/Switch/index.js';
</script>

<form>
	<Switch.Root name="updates" defaultChecked>
		<Switch.Control><Switch.Thumb /></Switch.Control>
		<Switch.Label>Updates</Switch.Label>
		<Switch.HiddenInput />
	</Switch.Root>
	<Switch.Root
		disabled
		ids={{label: 'locked-label', hiddenInput: 'locked-input'}}
	>
		<Switch.Label>Locked</Switch.Label>
		<Switch.HiddenInput />
	</Switch.Root>
</form>
