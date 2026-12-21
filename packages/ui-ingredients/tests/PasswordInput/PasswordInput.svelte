<script lang="ts">
import {PasswordInput} from '@lib/PasswordInput/index.js';
</script>

<PasswordInput.Root>
	<PasswordInput.Label>Password</PasswordInput.Label>
	<PasswordInput.Control>
		<PasswordInput.Input />
		<PasswordInput.VisibilityTrigger aria-label="Toggle password visibility"
			>Toggle</PasswordInput.VisibilityTrigger
		>
	</PasswordInput.Control>
</PasswordInput.Root>
