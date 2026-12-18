<script lang="ts">
import {DatePicker} from '@lib/DatePicker/index.js';
</script>

<DatePicker.Root lazyMount keepMounted={false} fixedWeeks>
	{#snippet children(api)}
		<DatePicker.Label>Date</DatePicker.Label>
		<DatePicker.Control>
			<DatePicker.Input />
			<DatePicker.Trigger data-testid="toggle">Calendar</DatePicker.Trigger>
			<DatePicker.ClearTrigger>Clear date</DatePicker.ClearTrigger>
		</DatePicker.Control>
		<DatePicker.Positioner>
			<DatePicker.Content data-testid="panel">
				<DatePicker.View view="day">
					<DatePicker.ViewControl>
						<DatePicker.PrevTrigger>Previous</DatePicker.PrevTrigger>
						<DatePicker.ViewTrigger>
							<DatePicker.RangeText />
						</DatePicker.ViewTrigger>
						<DatePicker.NextTrigger>Next</DatePicker.NextTrigger>
					</DatePicker.ViewControl>
					<DatePicker.Table>
						<DatePicker.TableBody>
							{#each api().weeks as week}
								<DatePicker.TableRow>
									{#each week as day}
										<DatePicker.DayTableCell value={day}>
											<DatePicker.DayTableCellTrigger>
												{day.day}
											</DatePicker.DayTableCellTrigger>
										</DatePicker.DayTableCell>
									{/each}
								</DatePicker.TableRow>
							{/each}
						</DatePicker.TableBody>
					</DatePicker.Table>
				</DatePicker.View>
			</DatePicker.Content>
		</DatePicker.Positioner>
	{/snippet}
</DatePicker.Root>
