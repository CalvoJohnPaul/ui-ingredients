<script lang="ts">
import {AngleSlider} from '@lib/AngleSlider/index.js';
</script>

<AngleSlider.Root defaultValue={30} step={5}>
	<AngleSlider.Label>Level</AngleSlider.Label>
	<AngleSlider.Control>
		<AngleSlider.Thumb />
		<AngleSlider.HiddenInput />
	</AngleSlider.Control>
</AngleSlider.Root>
