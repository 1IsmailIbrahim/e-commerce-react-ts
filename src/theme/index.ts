import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false,
};

const focusRing = { boxShadow: "0 0 0 2px var(--chakra-colors-canvas), 0 0 0 4px var(--chakra-colors-fg)" };

const field = {
  borderRadius: 0,
  borderColor: "line",
  bg: "canvas",
  _hover: { borderColor: "muted" },
  _focusVisible: { borderColor: "fg", boxShadow: "0 0 0 1px var(--chakra-colors-fg)" },
  _invalid: { borderColor: "sale", boxShadow: "0 0 0 1px var(--chakra-colors-sale)" },
  _placeholder: { color: "muted" },
};

const theme = extendTheme({
  config,
  fonts: {
    heading: `"Archivo", ui-sans-serif, system-ui, sans-serif`,
    body: `"Instrument Sans", ui-sans-serif, system-ui, sans-serif`,
  },
  colors: {
    ink: {
      50: "#f6f6f4",
      100: "#ecebe8",
      200: "#d9d8d3",
      300: "#b9b7b0",
      400: "#8f8d86",
      500: "#6c6a64",
      600: "#4e4d48",
      700: "#363532",
      800: "#21211f",
      900: "#121211",
    },
  },
  semanticTokens: {
    colors: {
      canvas: { default: "#ffffff", _dark: "#10100f" },
      surface: { default: "#f4f3ef", _dark: "#1a1a18" },
      fg: { default: "#121211", _dark: "#f1f0ec" },
      muted: { default: "#6c6a64", _dark: "#9b9992" },
      line: { default: "#e6e4de", _dark: "#2b2b28" },
      accent: { default: "#3f4b31", _dark: "#b9c79e" },
      sale: { default: "#a3361f", _dark: "#e88e72" },
      "chakra-body-bg": { default: "#ffffff", _dark: "#10100f" },
      "chakra-border-color": { default: "#e6e4de", _dark: "#2b2b28" },
    },
  },
  styles: {
    global: {
      body: { bg: "canvas", color: "fg", WebkitFontSmoothing: "antialiased" },
      "::selection": { bg: "fg", color: "canvas" },
    },
  },
  components: {
    Heading: {
      baseStyle: { fontWeight: 600, letterSpacing: "-0.02em", fontStretch: "112%" },
    },
    Button: {
      baseStyle: { borderRadius: 0, fontWeight: 600, letterSpacing: "0.01em", _focusVisible: focusRing },
      sizes: {
        sm: { h: 9, px: 4, fontSize: "sm" },
        md: { h: "44px", px: 6, fontSize: "sm" },
        lg: { h: "52px", px: 8, fontSize: "md" },
      },
      variants: {
        solid: {
          bg: "fg",
          color: "canvas",
          _hover: { bg: "ink.700", _dark: { bg: "ink.200" }, _disabled: { bg: "fg" } },
          _active: { bg: "ink.800", _dark: { bg: "ink.300" } },
        },
        outline: {
          borderColor: "fg",
          color: "fg",
          _hover: { bg: "surface" },
          _active: { bg: "surface" },
        },
        ghost: {
          color: "fg",
          _hover: { bg: "surface" },
          _active: { bg: "surface" },
        },
        link: { color: "fg", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: "4px", _hover: { color: "muted" } },
        light: {
          bg: "white",
          color: "ink.900",
          _hover: { bg: "ink.100" },
        },
      },
      defaultProps: { variant: "solid", size: "md" },
    },
    IconButton: { baseStyle: { borderRadius: 0 } },
    Input: { variants: { outline: { field } }, sizes: { md: { field: { h: "44px" } } } },
    NumberInput: { variants: { outline: { field } } },
    Select: { variants: { outline: { field } }, sizes: { md: { field: { h: "44px" } } } },
    Textarea: { variants: { outline: field } },
    Checkbox: {
      baseStyle: {
        control: {
          borderRadius: 0,
          borderColor: "ink.300",
          _checked: { bg: "fg", borderColor: "fg", color: "canvas", _hover: { bg: "fg", borderColor: "fg" } },
        },
      },
    },
    Radio: {
      baseStyle: {
        control: {
          borderColor: "ink.300",
          _checked: { bg: "fg", borderColor: "fg", color: "canvas", _hover: { bg: "fg", borderColor: "fg" } },
        },
      },
    },
    Modal: { baseStyle: { dialog: { borderRadius: 0, bg: "canvas" }, overlay: { bg: "blackAlpha.500" } } },
    Drawer: { baseStyle: { dialog: { bg: "canvas" }, overlay: { bg: "blackAlpha.500" } } },
    Menu: {
      baseStyle: {
        list: { borderRadius: 0, borderColor: "line", bg: "canvas", py: 1, boxShadow: "lg", minW: "44" },
        item: { bg: "canvas", fontSize: "sm", py: 2, px: 3, _hover: { bg: "surface" }, _focus: { bg: "surface" } },
      },
    },
    Badge: { baseStyle: { borderRadius: 0, fontWeight: 600, letterSpacing: "0.04em", px: 2, py: 0.5 } },
    Tag: { baseStyle: { container: { borderRadius: 0 } } },
    Tooltip: { baseStyle: { borderRadius: 0, bg: "fg", color: "canvas", fontSize: "xs", px: 2, py: 1 } },
    Divider: { baseStyle: { borderColor: "line", opacity: 1 } },
    Table: {
      variants: {
        simple: {
          th: { borderColor: "line", color: "muted", fontWeight: 500, textTransform: "none", letterSpacing: "normal", fontSize: "xs", fontFamily: "body" },
          td: { borderColor: "line", fontSize: "sm" },
        },
      },
    },
    Skeleton: {
      baseStyle: { borderRadius: 0 },
      defaultProps: { startColor: "surface", endColor: "line" },
    },
  },
});

export default theme;
