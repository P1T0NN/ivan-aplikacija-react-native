// COMPONENTS
import { Progress } from "@/components/ui/progress";

type ProgressBarProps = Omit<
	React.ComponentProps<typeof Progress>,
	"value" | "indicatorClassName"
> & {
	// Percent used. Above 100 is allowed: the bar stays full and danger-colored.
	value: number;
	// The percent where the bar turns yellow.
	warningThreshold?: number;
	// The percent where the bar turns red.
	dangerThreshold?: number;
};

function getIndicatorColor(
	value: number,
	warningThreshold: number,
	dangerThreshold: number,
) {
	if (value >= dangerThreshold) return "bg-destructive";
	if (value >= warningThreshold) return "bg-warning";

	return "bg-primary";
}

// A progress bar that changes color as it fills: primary, then yellow, then destructive.
export function ProgressBar({
	value,
	warningThreshold = 80,
	dangerThreshold = 100,
	...props
}: ProgressBarProps) {
	const indicatorColor = getIndicatorColor(
		value,
		warningThreshold,
		dangerThreshold,
	);

	// Progress doesn't pass its value to the primitive's root, so screen readers would always hear 0.
	const accessibilityValue = {
		min: 0,
		max: 100,
		now: Math.round(Math.min(value, 100)),
	};

	return (
		<Progress
			value={value}
			indicatorClassName={indicatorColor}
			accessibilityValue={accessibilityValue}
			{...props}
		/>
	);
}
