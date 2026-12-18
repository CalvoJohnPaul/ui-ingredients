<script lang="ts">
import {Toast, Toaster, createToaster} from '@lib/Toast/index.js';
const toaster = createToaster({placement: 'bottom-end', duration: Infinity});
let uploadId = '';
</script>

<button
	type="button"
	onclick={() => toaster.create({title: 'Saved', description: 'Draft updated'})}
>
	Save
</button>
<button
	type="button"
	onclick={() =>
		(uploadId = toaster.create({title: 'Uploading', type: 'loading'}))}
>
	Upload
</button>
<button
	type="button"
	onclick={() => toaster.update(uploadId, {title: 'Complete', type: 'success'})}
>
	Finish
</button>
<Toaster {toaster}>
	<Toast.Root>
		<Toast.Title />
		<Toast.Description />
		<Toast.CloseTrigger>Dismiss</Toast.CloseTrigger>
	</Toast.Root>
</Toaster>
