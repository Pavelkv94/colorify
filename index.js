// Define color codes
const colors = {
  bgColor: {
    // Background colors
    bgBlack: "\x1b[40m",
    bgRed: "\x1b[41m",
    bgGreen: "\x1b[42m",
    bgYellow: "\x1b[43m",
    bgBlue: "\x1b[44m",
    bgMagenta: "\x1b[45m",
    bgCyan: "\x1b[46m",
    bgWhite: "\x1b[47m",
  },
  textColor: {
    // Text colors
    black: "\x1b[30m",
    red: "\x1b[31m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    magenta: "\x1b[35m",
    cyan: "\x1b[36m",
    white: "\x1b[37m",
  },
  decoration: {
    reset: "\x1b[0m",
    bright: "\x1b[1m",
    dim: "\x1b[2m",
    italic: "\x1b[3m",
    underline: "\x1b[4m",
    inverse: "\x1b[7m",
    hidden: "\x1b[8m",
    strikethrough: "\x1b[9m",
  },
};

const RESET = colors.decoration.reset;

// Helper function to apply colors.
// Resets inside `text` (from nested applyColor calls) would also cancel the
// outer style, so the outer code is re-applied after each of them.
// Colours are disabled when the NO_COLOR environment variable is set to a
// non-empty value (https://no-color.org). Read on every call so it can be
// toggled at runtime.
const isColorDisabled = () => {
  const env = typeof process !== "undefined" && process.env ? process.env : {};
  return Boolean(env.NO_COLOR);
};

const applyColor = (text, ...colorCodes) => {
  const colorCode = colorCodes.join("");

  if (!colorCode || isColorDisabled()) {
    return String(text);
  }

  const content = String(text).split(RESET).join(RESET + colorCode);
  return `${colorCode}${content}${RESET}`;
};

// Export functions for different colors
module.exports = {
  applyColor,
  colors,
};
