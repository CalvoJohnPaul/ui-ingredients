<script lang="ts">
import {
	Checkbox,
	DatePicker,
	EnvironmentProvider,
	Field,
	NumberInput,
} from '@lib';

let {rootNode}: {rootNode?: ShadowRoot} = $props();
let invalid = $state(false);
</script>

<EnvironmentProvider {rootNode}>
	<Field.Root required {invalid}>
		<Field.Label>Email</Field.Label>
		<Field.Input type="email" />
		<Field.HelperText>Work address</Field.HelperText>
		<Field.ErrorText>Enter an email</Field.ErrorText>
	</Field.Root>
</EnvironmentProvider>
{#if new URLSearchParams(location.search).has('controls')}
	<Field.Root {invalid}>
		<Field.Label>Booking dates</Field.Label>
		<DatePicker.Root selectionMode="range" ids={{root: 'booking'}}>
			<DatePicker.Control>
				<DatePicker.Input index={0} />
				<DatePicker.Input index={1} />
			</DatePicker.Control>
		</DatePicker.Root>
		<Field.HelperText>Use the local time zone.</Field.HelperText>
		<Field.ErrorText>Choose valid dates.</Field.ErrorText>
	</Field.Root>
	<Field.Root>
		<Field.Label>Guests</Field.Label>
		<NumberInput.Root ids={{root: 'guests'}}>
			<NumberInput.Input />
		</NumberInput.Root>
	</Field.Root>
	<Field.Root>
		<Field.Label>Breakfast</Field.Label>
		<Checkbox.Root ids={{root: 'breakfast'}}>
			<Checkbox.Control />
			<Checkbox.HiddenInput />
		</Checkbox.Root>
	</Field.Root>
{/if}
<button type="button" onclick={() => (invalid = !invalid)}>Validate</button>
