// REACT IMPORTS
import { Fragment, useState } from "react";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ControlledBottomSheet } from "@/components/ui/custom-components/controlled-bottom-sheet/controlled-bottom-sheet";

// TYPES
import type { ButtonProps } from "@/components/ui/button";

type BottomSheetTriggerProps = {
	// What the trigger button shows, e.g. <Text>Filters</Text>.
	trigger: React.ReactNode;
	triggerVariant?: ButtonProps["variant"];
	// "icon" for a trigger that shows only an icon; pass triggerAccessibilityLabel with it.
	triggerSize?: ButtonProps["size"];
	triggerAccessibilityLabel?: string;
	// Extra trigger button classes, e.g. "border-destructive".
	triggerClassName?: string;
	// The sheet's action is still running (e.g. the sheet was swiped away mid-request): the trigger
	// shows a spinner and can't reopen the sheet until it's done.
	isPending?: boolean;
	// Runs each time the sheet opens, e.g. to reset a draft to the current values.
	onOpen?: () => void;
	// The sheet's content. Pass a function to get `close`, for buttons inside the sheet that should close it.
	children: React.ReactNode | ((close: () => void) => React.ReactNode);
};

// A button and the native bottom sheet it opens (ControlledBottomSheet), in one component.
// Owns its own open state, so nothing has to be wired between a trigger and a separate sheet.
export function BottomSheetTrigger({
	trigger,
	triggerVariant = "outline",
	triggerSize,
	triggerAccessibilityLabel,
	triggerClassName,
	isPending = false,
	onOpen,
	children,
}: BottomSheetTriggerProps) {
	const [isOpen, setIsOpen] = useState(false);
	// Bumped on every open to remount the content, so state inside it (e.g. a mutation's error) starts fresh.
	const [openCount, setOpenCount] = useState(0);

	const close = () => setIsOpen(false);
	// An icon-only trigger has no room for both, so the spinner takes the icon's place.
	const showTrigger = !(isPending && triggerSize === "icon");

	const handleOpen = () => {
		onOpen?.();
		setOpenCount((count) => count + 1);
		setIsOpen(true);
	};

	return (
		<>
			<Button
				variant={triggerVariant}
				size={triggerSize}
				accessibilityLabel={triggerAccessibilityLabel}
				className={triggerClassName}
				disabled={isPending}
				onPress={handleOpen}
			>
				{isPending && <Spinner />}
				{showTrigger && trigger}
			</Button>

			<ControlledBottomSheet isOpen={isOpen} onClose={close}>
				{/* New key per open: remounts the content so its state starts fresh. */}
				<Fragment key={openCount}>
					{typeof children === "function"
						? children(close)
						: children}
				</Fragment>
			</ControlledBottomSheet>
		</>
	);
}
