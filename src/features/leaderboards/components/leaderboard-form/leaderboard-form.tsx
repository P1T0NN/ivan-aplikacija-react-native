// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { FormSelect } from "@/components/ui/custom-components/form/form-select";
import { HeaderSubmitButton } from "@/components/ui/custom-components/header-submit-button/header-submit-button";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// HOOKS
import { useFormChanges } from "@/hooks/useFormChanges";

// CONFIG
import { MAX_LEADERBOARD_PRIZE_LENGTH } from "@/features/leaderboards/config";

// DATA
import { LEADERBOARD_METRIC_OPTIONS } from "@/features/leaderboards/data/leaderboardsOptionsData";

// UTILS
import { getLeaderboardPrize } from "@/features/leaderboards/utils/getLeaderboardPrize";

// TYPES
import type {
    Leaderboard,
    LeaderboardContenderType,
    LeaderboardMetric,
} from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardFormValues = {
    name: string;
    metric: LeaderboardMetric;
    // For first place. "" for none.
    prize: string;
};

type LeaderboardFormProps = {
    leaderboard: Leaderboard;
    // Who is ranked, so who the prize is for.
    contenderType: LeaderboardContenderType;
    isSaving: boolean;
    fieldErrors: { name?: string; prize?: string };
    // Why saving failed, already translated. null while it didn't.
    errorMessage: string | null;
    // Only what changed.
    onSave: (changes: Partial<LeaderboardFormValues>) => void;
};

// A leaderboard's name, what it ranks by and the prize for first place, and Save, disabled until something changed.
// Emptying the prize removes it. For a team's and the organization's: each edit page has its own request.
export function LeaderboardForm({
    leaderboard,
    contenderType,
    isSaving,
    fieldErrors,
    errorMessage,
    onSave,
}: LeaderboardFormProps) {
    const { t } = useTranslation();

    const form = useFormChanges<LeaderboardFormValues>({
        name: leaderboard.name,
        metric: leaderboard.metric,
        prize: getLeaderboardPrize(leaderboard.rewards) ?? "",
    });

    const metricOptions = LEADERBOARD_METRIC_OPTIONS.map((metricOption) => ({
        value: metricOption.value,
        label: t(metricOption.label),
    }));

    const prizeHint =
        contenderType === "team" ? t("LeaderboardsFeature.LeaderboardForm.teamPrizeHint") : t("LeaderboardsFeature.LeaderboardForm.memberPrizeHint");

    // Shared by the Save at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = !form.isDirty || isSaving;

    const handleNameChange = (name: string) => {
        form.setValue("name", name);
    };

    const handleMetricChange = (metric: LeaderboardMetric) => {
        form.setValue("metric", metric);
    };

    const handlePrizeChange = (prize: string) => {
        form.setValue("prize", prize);
    };

    const handleSave = () => {
        onSave(form.changes);
    };

    return (
        <View className="gap-6">
            <HeaderSubmitButton action="save" disabled={isSubmitDisabled} onPress={handleSave} />

            <View className="gap-2">
                <FormInput
                    label={t("LeaderboardsFeature.LeaderboardForm.nameLabel")}
                    error={fieldErrors.name}
                    value={form.values.name}
                    onChangeText={handleNameChange}
                    autoCapitalize="words"
                    // Rust's limit.
                    maxLength={50}
                    returnKeyType="done"
                    editable={!isSaving}
                />

                <Text variant="muted">
                    {t("LeaderboardsFeature.LeaderboardForm.nameHint")}
                </Text>
            </View>

            <View className="gap-2">
                <FormSelect
                    label={t("LeaderboardsFeature.LeaderboardForm.metricLabel")}
                    options={metricOptions}
                    value={form.values.metric}
                    onChange={handleMetricChange}
                    disabled={isSaving}
                />

                <Text variant="muted">
                    {t("LeaderboardsFeature.LeaderboardForm.metricHint")}
                </Text>
            </View>

            <View className="gap-2">
                <FormInput
                    label={t("LeaderboardsFeature.LeaderboardForm.prizeLabel")}
                    error={fieldErrors.prize}
                    value={form.values.prize}
                    onChangeText={handlePrizeChange}
                    placeholder={t("LeaderboardsFeature.LeaderboardForm.prizePlaceholder")}
                    autoCapitalize="sentences"
                    maxLength={MAX_LEADERBOARD_PRIZE_LENGTH}
                    returnKeyType="done"
                    editable={!isSaving}
                />

                <Text variant="muted">
                    {prizeHint}
                </Text>
            </View>

            <View className="gap-4">
                <Button size="lg" disabled={isSubmitDisabled} onPress={handleSave}>
                    {isSaving && <Spinner />}
                    <Text>{t("LeaderboardsFeature.LeaderboardForm.save")}</Text>
                </Button>

                {/* Why it failed (not allowed anymore, team deleted), under the button. */}
                <ErrorMessage message={errorMessage} className="text-center" />
            </View>
        </View>
    );
}
