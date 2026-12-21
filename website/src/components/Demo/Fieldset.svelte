<script lang="ts">
import {Fieldset} from 'ui-ingredients';

let email = $state('');
let phone = $state('');
let disabled = $state(false);
let invalid = $derived(!disabled && !email.trim() && !phone.trim());
</script>

<div class="mx-auto grid w-full max-w-xs gap-4">
	<Fieldset.Root
		{disabled}
		{invalid}
		class="rounded-lg border border-neutral-400 p-4 disabled:opacity-50"
	>
		<Fieldset.Legend class="px-1 font-medium">Contact details</Fieldset.Legend>
		<Fieldset.HelperText class="text-sm"
			>Enter an email address or phone number.</Fieldset.HelperText
		>
		<label class="mt-3 grid gap-1">
			<span>Email</span>
			<input
				type="email"
				bind:value={email}
				class="rounded border border-neutral-400 px-2 py-1"
			>
		</label>
		<label class="mt-3 grid gap-1">
			<span>Phone</span>
			<input
				type="tel"
				bind:value={phone}
				class="rounded border border-neutral-400 px-2 py-1"
			>
		</label>
		<Fieldset.ErrorText
			class="mt-2 block text-sm text-red-600 dark:text-red-400"
		>
			Both fields are empty.
		</Fieldset.ErrorText>
	</Fieldset.Root>
	<label class="flex items-center gap-2 text-sm">
		<input type="checkbox" bind:checked={disabled}>
		Disable contact details
	</label>
</div>
