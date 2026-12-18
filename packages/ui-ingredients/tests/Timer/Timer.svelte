<script lang="ts">
import {Timer} from '@lib/Timer/index.js';
let completed = $state(0);
</script>

<Timer.Root
	countdown
	startMs={3000}
	targetMs={0}
	onComplete={() => completed++}
>
	<Timer.Area>
		<Timer.Item type="seconds"><Timer.ItemValue /></Timer.Item>
	</Timer.Area>
	<Timer.Control>
		<Timer.ActionTrigger action="start">Start</Timer.ActionTrigger>
		<Timer.ActionTrigger action="pause">Pause</Timer.ActionTrigger>
		<Timer.ActionTrigger action="resume">Resume</Timer.ActionTrigger>
		<Timer.ActionTrigger action="reset">Reset</Timer.ActionTrigger>
	</Timer.Control>
</Timer.Root>
<output>{completed}</output>
