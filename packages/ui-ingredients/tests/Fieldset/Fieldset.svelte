<script lang="ts">
import {
	Checkbox,
	Clipboard,
	ColorPicker,
	DatePicker,
	Field,
	Fieldset,
	Slider,
	Switch,
} from '@lib';

let disabled = $state(false);
let invalid = $state(false);
let showHelper = $state(true);
</script>

<form>
	<Fieldset.Root {disabled} {invalid} ids={{helperText: 'contact-hint'}}>
		<Fieldset.Legend>Contact details</Fieldset.Legend>
		<Field.Root>
			<Field.Label>Email</Field.Label>
			<Field.Input name="email" />
		</Field.Root>
		<input aria-label="Phone" name="phone">
		{#if showHelper}
			<Fieldset.HelperText>
				{#snippet asChild(props)}
					<p {...props()}>Provide at least one contact method.</p>
				{/snippet}
			</Fieldset.HelperText>
		{/if}
		<Fieldset.ErrorText>Both fields are empty.</Fieldset.ErrorText>
	</Fieldset.Root>
	<Fieldset.Root>
		<Fieldset.Legend>Preferences</Fieldset.Legend>
		<Fieldset.HelperText>Optional</Fieldset.HelperText>
	</Fieldset.Root>
</form>
<Fieldset.Root {disabled} {invalid}>
	{#snippet asChild(props)}
		<!-- Use a div to isolate context inheritance from native fieldset behavior. -->
		<div {...props()}>
			<Checkbox.Root disabled={false}>
				<Checkbox.Control />
				<Checkbox.Label>Updates</Checkbox.Label>
				<Checkbox.HiddenInput />
			</Checkbox.Root>
			<Clipboard.Root value="Invite link">
				<Clipboard.Input />
				<Clipboard.Trigger>Copy link</Clipboard.Trigger>
			</Clipboard.Root>
			<ColorPicker.Root>
				<ColorPicker.Control>
					<ColorPicker.ChannelInput channel="hex" />
					<ColorPicker.Trigger data-testid="color">Choose</ColorPicker.Trigger>
				</ColorPicker.Control>
			</ColorPicker.Root>
			<Slider.Root defaultValue={[30]}>
				<Slider.Label>Volume</Slider.Label>
				<Slider.Control>
					<Slider.Track />
					<Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb>
				</Slider.Control>
			</Slider.Root>
			<Fieldset.Root disabled={false}>
				<Switch.Root name="alerts">
					<Switch.Control />
					<Switch.Label>Alerts</Switch.Label>
					<Switch.HiddenInput />
				</Switch.Root>
			</Fieldset.Root>
			<Field.Root invalid disabled={false}>
				<DatePicker.Root>
					<DatePicker.Control>
						<DatePicker.Input data-testid="date" />
					</DatePicker.Control>
				</DatePicker.Root>
			</Field.Root>
			<Clipboard.Root disabled
				><Clipboard.Trigger>Locked</Clipboard.Trigger></Clipboard.Root
			>
		</div>
	{/snippet}
</Fieldset.Root>
<button type="button" onclick={() => (disabled = !disabled)}>
	Toggle disabled
</button>
<button type="button" onclick={() => (invalid = !invalid)}>Validate</button>
<button type="button" onclick={() => (showHelper = !showHelper)}>
	Toggle hint
</button>

<style>
:global([data-scope="fieldset"][data-part="error-text"][data-state="closed"]) {
	animation: fade 1s forwards;
}
@keyframes fade {
	to {
		opacity: 0;
	}
}
</style>
