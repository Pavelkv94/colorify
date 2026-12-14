// Compile-only check that index.d.ts matches the runtime API.
import { applyColor, colors } from "@pavelkv94/colorify";

const red: string = applyColor("text", colors.textColor.red);
const combined: string = applyColor("text", colors.bgColor.bgBlue + colors.decoration.bright);

// @ts-expect-error unknown colour names are rejected
colors.textColor.orange;

export { red, combined };
