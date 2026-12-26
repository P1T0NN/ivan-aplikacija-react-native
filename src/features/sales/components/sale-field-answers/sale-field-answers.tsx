// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Text } from "@/components/ui/text";

// TYPES
import type { SaleFieldAnswer } from "@/features/sales/types/salesTypes";

type SaleFieldAnswersProps = {
    answers: SaleFieldAnswer[];
};

// The last part of a sale's card: the answers to the organization's custom fields, under a line. Nothing without any.
export function SaleFieldAnswers({ answers }: SaleFieldAnswersProps) {
    if (answers.length === 0) return null;

    return (
        <View className="mt-2 gap-1 border-t border-border pt-3">
            {/* The index is safe as key: a recorded sale's answers never change, and two could share a name. */}
            {answers.map((answer, index) => (
                <View key={index} className="flex-row justify-between gap-3">
                    <Text variant="muted" className="max-w-[45%]">
                        {answer.name}
                    </Text>
                    
                    <Text className="flex-1 text-right text-sm">{answer.value}</Text>
                </View>
            ))}
        </View>
    );
}
