// How much a sum changed from the previous one, in percent: 120 after 100 is 20, 80 after 100 is -20. Rounded to one decimal
// under 10%, otherwise to a whole number. `previousAmount` must be more than 0: nothing can be compared with nothing.
export function getSalesChangePercent(amount: number, previousAmount: number) {
    const changePercent = ((amount - previousAmount) / previousAmount) * 100;

    if (Math.abs(changePercent) < 10) return Math.round(changePercent * 10) / 10;

    return Math.round(changePercent);
}
