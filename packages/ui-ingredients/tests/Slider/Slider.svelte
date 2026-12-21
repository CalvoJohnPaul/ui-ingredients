<script lang="ts">
import {Slider} from '@lib/Slider/index.js';
</script>

<form>
	<Slider.Root name="level" defaultValue={[30]} step={5}>
		<Slider.Label>Level</Slider.Label>
		<Slider.Control>
			<Slider.Track><Slider.Range /></Slider.Track>
			<Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb>
		</Slider.Control>
	</Slider.Root>
</form>
