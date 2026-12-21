<script lang="ts">
import {Editable} from '@lib/Editable/index.js';
</script>

<Editable.Root defaultValue="Draft">
	<Editable.Label>Title</Editable.Label>
	<Editable.Area>
		<Editable.Input />
		<Editable.Preview />
	</Editable.Area>
	<Editable.Control>
		<Editable.EditTrigger>Edit</Editable.EditTrigger>
		<Editable.SubmitTrigger aria-label="Save">Save</Editable.SubmitTrigger>
		<Editable.CancelTrigger>Cancel</Editable.CancelTrigger>
	</Editable.Control>
</Editable.Root>
