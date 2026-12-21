// REACT IMPORTS
import { useState } from "react";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import {
	AlertDialog,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// TYPES
import type { ButtonProps } from "@/components/ui/button";

type ConfirmActionButtonProps = {
	// On the trigger and the dialog's confirm button, e.g. "Disconnect", "Unban".
	label: string;
	// e.g. "Disconnect Google?"
	title: string;
	// What happens and whether it can be undone.
	description: string;
	// Red buttons, for actions that are hard to undo (disconnect, delete). Otherwise an outline trigger and a
	// default confirm button (e.g. unban).
	destructive?: boolean;
	// The trigger's look, when outline or red doesn't fit, e.g. "default" for the main action of a pair (Accept
	// next to Decline). Left out: red with `destructive`, otherwise outline.
	triggerVariant?: ButtonProps["variant"];
	triggerSize?: ButtonProps["size"];
	// The caller's mutation is running: both buttons show a spinner and are disabled. Also shown on the
	// trigger if the dialog was dismissed mid-request.
	isPending?: boolean;
	// The caller's mutation.errorMessage, shown inside the dialog.
	errorMessage?: string | null;
	// Runs each time the dialog opens, e.g. mutation.reset so a previous attempt's error is gone.
	onOpen?: () => void;
	// Runs the action. Call `close` once it went through (e.g. in mutate's onSuccess), so a failure stays visible.
	onConfirm: (close: () => void) => void;
};

// A button that asks "Are you sure?" in an AlertDialog before running the action.
// Owns the dialog's open state; the caller keeps the mutation (feature components own their requests).
export function ConfirmActionButton({
	label,
	title,
	description,
	destructive = false,
	triggerVariant,
	triggerSize,
	isPending = false,
	errorMessage,
	onOpen,
	onConfirm,
}: ConfirmActionButtonProps) {
	const { t } = useTranslation();

	const [isOpen, setIsOpen] = useState(false);

	const close = () => setIsOpen(false);
	const defaultTriggerVariant = destructive ? "destructive" : "outline";
	const confirmVariant = destructive ? "destructive" : "default";

	const handleOpenChange = (open: boolean) => {
		if (open) onOpen?.();
		setIsOpen(open);
	};

	const handleConfirm = () => {
		onConfirm(close);
	};

	return (
		<AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
			<AlertDialogTrigger asChild>
				<Button
					variant={triggerVariant ?? defaultTriggerVariant}
					size={triggerSize}
					disabled={isPending}
				>
					{isPending && <Spinner />}
					<Text>{label}</Text>
				</Button>
			</AlertDialogTrigger>

			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>{title}</AlertDialogTitle>
					<AlertDialogDescription>
						{description}
					</AlertDialogDescription>
				</AlertDialogHeader>

				<ErrorMessage message={errorMessage} />

				<AlertDialogFooter>
					<AlertDialogCancel disabled={isPending}>
						<Text>
							{t("CustomComponents.ConfirmActionButton.cancel")}
						</Text>
					</AlertDialogCancel>

					{/* A plain Button, not AlertDialogAction: that one closes the dialog before the request finishes. */}
					<Button
						variant={confirmVariant}
						disabled={isPending}
						onPress={handleConfirm}
					>
						{isPending && <Spinner />}
						<Text>{label}</Text>
					</Button>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
