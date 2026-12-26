// An amount in cents as money in the given language: 125000 in USD is "$1,250.00" in English.
export function formatMoney(amountInCents: number, currency: string, language: string) {
    return new Intl.NumberFormat(language, { style: "currency", currency }).format(
        amountInCents / 100,
    );
}
