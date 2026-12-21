// REACT IMPORTS
import { useEffect, useId } from "react";

// LIBRARIES
import Animated, {
	Easing,
	Extrapolation,
	interpolate,
	useAnimatedProps,
	useSharedValue,
	withTiming,
} from "react-native-reanimated";
import Svg, {
	Defs,
	Ellipse,
	G,
	LinearGradient,
	Path,
	Stop,
} from "react-native-svg";
import { THEME } from "@/lib/theme";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { mixHslColors } from "@/utils/mixHslColors";

// TYPES
import type { SharedValue } from "react-native-reanimated";

type LogoSvgProps = {
	// Width and height in points.
	size?: number;
	// Draws the lines in once when it appears. Skipped when the phone's Reduce Motion setting is on.
	animation?: boolean;
	// For screen readers. Leave it out when the logo is only decoration.
	label?: string;
};

const AnimatedEllipse = Animated.createAnimatedComponent(Ellipse);
const AnimatedPath = Animated.createAnimatedComponent(Path);

const DRAW_DURATION_MS = 1100;

// Measured lengths of each line. A dash this long, slid along the line, is what reveals it.
const ELLIPSE_LENGTH = 871;
const WEAVE_LENGTH = 265;

// Where each line starts and ends drawing, from 0 to 1 of the whole animation. They overlap, so it reads as one motion.
const BACK_LINE = { start: 0, end: 0.7 };
const FRONT_LINE = { start: 0.15, end: 0.85 };
const WEAVE_LINE = { start: 0.65, end: 1 };

function getLineDrawProps(
	progress: SharedValue<number>,
	{ start, end }: { start: number; end: number },
	length: number,
) {
	"worklet";

	const drawn = interpolate(
		progress.get(),
		[start, end],
		[0, 1],
		Extrapolation.CLAMP,
	);

	return {
		strokeDashoffset: length * (1 - drawn),
		// Round line caps still paint a dot at the start of a fully hidden dash.
		strokeOpacity: drawn > 0 ? 1 : 0,
	};
}

// The company logo as a vector, in the theme's colors.
export function LogoSvg({ size = 64, animation, label }: LogoSvgProps) {
	const { primary, background, foreground } = THEME[useColorScheme()];
	const id = useId();

	const progress = useSharedValue(animation ? 0 : 1);

	useEffect(() => {
		if (!animation) return;

		progress.set(
			withTiming(1, {
				duration: DRAW_DURATION_MS,
				easing: Easing.inOut(Easing.cubic),
			}),
		);
	}, [animation, progress]);

	const backLineProps = useAnimatedProps(() =>
		getLineDrawProps(progress, BACK_LINE, ELLIPSE_LENGTH),
	);
	const frontLineProps = useAnimatedProps(() =>
		getLineDrawProps(progress, FRONT_LINE, ELLIPSE_LENGTH),
	);
	const weaveLineProps = useAnimatedProps(() =>
		getLineDrawProps(progress, WEAVE_LINE, WEAVE_LENGTH),
	);

	const backGradient = `${id}-back`;
	const frontGradient = `${id}-front`;
	const backStroke = `url(#${backGradient})`;
	const frontStroke = `url(#${frontGradient})`;
	const hasLabel = Boolean(label);
	const accessibilityRole = hasLabel ? "image" : undefined;

	return (
		<Svg
			width={size}
			height={size}
			viewBox="104 105 400 400"
			fill="none"
			accessible={hasLabel}
			accessibilityRole={accessibilityRole}
			accessibilityLabel={label}
		>
			<Defs>
				<LinearGradient
					id={backGradient}
					x1="155"
					y1="170"
					x2="425"
					y2="470"
					gradientUnits="userSpaceOnUse"
				>
					<Stop stopColor={mixHslColors(primary, background, 0.45)} />
					<Stop offset="0.32" stopColor={primary} />
					<Stop
						offset="0.72"
						stopColor={mixHslColors(primary, foreground, 0.55)}
					/>
					<Stop
						offset="1"
						stopColor={mixHslColors(primary, background, 0.15)}
					/>
				</LinearGradient>
				<LinearGradient
					id={frontGradient}
					x1="440"
					y1="170"
					x2="175"
					y2="400"
					gradientUnits="userSpaceOnUse"
				>
					<Stop stopColor={mixHslColors(primary, background, 0.65)} />
					<Stop
						offset="0.25"
						stopColor={mixHslColors(primary, background, 0.25)}
					/>
					<Stop offset="0.6" stopColor={primary} />
					<Stop
						offset="1"
						stopColor={mixHslColors(primary, foreground, 0.5)}
					/>
				</LinearGradient>
			</Defs>

			<G strokeWidth={57} strokeLinecap="round">
				<AnimatedEllipse
					cx="256"
					cy="310"
					rx="108"
					ry="166"
					transform="rotate(-34 256 310)"
					stroke={backStroke}
					strokeDasharray={[ELLIPSE_LENGTH, ELLIPSE_LENGTH]}
					animatedProps={backLineProps}
				/>
				<AnimatedEllipse
					cx="352"
					cy="288"
					rx="108"
					ry="166"
					transform="rotate(34 352 288)"
					stroke={frontStroke}
					strokeDasharray={[ELLIPSE_LENGTH, ELLIPSE_LENGTH]}
					animatedProps={frontLineProps}
				/>
				{/* Part of the back line, drawn again on top, so the two rings look woven together. */}
				<AnimatedPath
					d="M162 238C153 273 170 326 202 372C230 412 264 437 296 444"
					stroke={backStroke}
					strokeDasharray={[WEAVE_LENGTH, WEAVE_LENGTH]}
					animatedProps={weaveLineProps}
				/>
			</G>
		</Svg>
	);
}
