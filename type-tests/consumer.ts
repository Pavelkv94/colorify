// Compile-only check that index.d.ts matches the runtime API.
import { applyColor, colors } from "@pavelkv94/colorify";

const red: string = applyColor("text", colors.textColor.red);
const combined: string = applyColor("text", colors.bgColor.bgBlue + colors.decoration.bright);

const variadic: string = applyColor(42, colors.bgColor.bgBlue, colors.textColor.white, colors.decoration.underline);

// @ts-expect-error codes must be strings
applyColor("text", 31);

// @ts-expect-error unknown colour names are rejected
colors.textColor.orange;

export { red, combined, variadic };
