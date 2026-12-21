const HSL_PATTERN = /^hsl\(([\d.]+) ([\d.]+)% ([\d.]+)%\)$/;

function parseHsl(color: string) {
    const match = HSL_PATTERN.exec(color);

    if (!match) throw new Error(`Not an hsl() color: ${color}`);

    return { hue: Number(match[1]), saturation: Number(match[2]), lightness: Number(match[3]) };
}

// Blends two of our theme's hsl() colors, for places that can't use CSS color-mix (React Native SVG).
// amount: how much of `other`, from 0 to 1. Keeps `base`'s hue, so mixing with a gray doesn't swing it around the
// color wheel.
export function mixHslColors(base: string, other: string, amount: number) {
    const from = parseHsl(base);
    const to = parseHsl(other);

    const saturation = from.saturation + (to.saturation - from.saturation) * amount;
    const lightness = from.lightness + (to.lightness - from.lightness) * amount;

    return `hsl(${from.hue} ${saturation}% ${lightness}%)`;
}
