// REACT IMPORTS
import { useId } from "react";

// RN IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// UTILS
import { cn } from "@/utils/cn";

type FormInputProps = React.ComponentProps<typeof Input> & {
	label: string;
	// Pass a user-facing message (e.g. mutation.errorMessage); null/undefined hides it.
	error?: string | null;
};

// Label + Input + error. With an error, label and border turn destructive.
// Links the label to the input with its own unique id, so callers never invent one.
// Reusables only styles aria-invalid on web, so native needs these classes.
export function FormInput({
	label,
	error,
	className,
	...inputProps
}: FormInputProps) {
	const isInvalid = Boolean(error);
	const labelId = useId();

	return (
		<View className="gap-2">
			<Label
				nativeID={labelId}
				className={cn(isInvalid && "text-destructive")}
			>
				{label}
			</Label>

			<Input
				aria-labelledby={labelId}
				aria-invalid={isInvalid}
				className={cn(isInvalid && "border-destructive", className)}
				{...inputProps}
			/>

			<ErrorMessage message={error} />
		</View>
	);
}
