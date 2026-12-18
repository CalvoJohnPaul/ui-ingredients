<script lang="ts">
import {Field} from '@lib/Field/index.js';
let invalid = $state(false);
</script>

<Field.Root required {invalid}>
	<Field.Label>Email</Field.Label>
	<Field.Input type="email" />
	<Field.HelperText>Work address</Field.HelperText>
	<Field.ErrorText>Enter an email</Field.ErrorText>
</Field.Root>
<button type="button" onclick={() => (invalid = !invalid)}>Validate</button>
