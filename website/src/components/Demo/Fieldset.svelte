<script lang="ts">
import Button from '@components/ui/Button.svelte';
import Input from '@components/ui/Input.svelte';
import Label from '@components/ui/Label.svelte';
import {Field, Fieldset} from 'ui-ingredients';

const fields = [
	{type: 'email', label: 'Email address', placeholder: 'you@example.com'},
	{type: 'tel', label: 'Phone number', placeholder: '+1 (555) 123-4567'},
] as const;

let values = $state({email: '', tel: ''});
let status = $state<'idle' | 'invalid' | 'submitting'>('idle');
let submitting = $derived(status === 'submitting');

async function submit(event: SubmitEvent) {
	event.preventDefault();
	if (submitting) return;
	if (!values.email.trim() && !values.tel.trim()) {
		status = 'invalid';
		return;
	}

	status = 'submitting';
	// Simulate a request without sending contact information.
	await new Promise((resolve) => setTimeout(resolve, 1500));
	status = 'idle';
}
</script>

<form
	class="mx-auto max-w-[20rem]"
	onsubmit={submit}
	oninput={() => (status = 'idle')}
>
	<Fieldset.Root
		disabled={submitting}
		invalid={status === 'invalid'}
		aria-busy={submitting}
	>
		<Fieldset.Legend class="font-lexend font-semibold"
			>Contact details</Fieldset.Legend
		>
		<Fieldset.HelperText
			class="mt-1 block text-sm text-neutral-600 dark:text-neutral-400"
		>
			Enter an email address or phone number.
		</Fieldset.HelperText>
		<div class="mt-5 grid gap-4">
			{#each fields as field}
				<Field.Root>
					<Field.Label>
						{#snippet asChild(props)}
							<Label {...props()}>{field.label}</Label>
						{/snippet}
					</Field.Label>
					<Field.Input>
						{#snippet asChild(props)}
							<Input
								{...props()}
								class="disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500 dark:disabled:bg-neutral-800"
								type={field.type}
								autocomplete={field.type}
								placeholder={field.placeholder}
								bind:value={values[field.type]}
							/>
						{/snippet}
					</Field.Input>
				</Field.Root>
			{/each}
		</div>
		<Fieldset.ErrorText
			class="mt-2 block text-sm font-medium text-red-600 dark:text-red-400"
		>
			Provide at least one way to reach you.
		</Fieldset.ErrorText>
		<Button type="submit" class="mt-5 w-full">
			{submitting ? 'Submitting…' : 'Submit'}
		</Button>
	</Fieldset.Root>
</form>
