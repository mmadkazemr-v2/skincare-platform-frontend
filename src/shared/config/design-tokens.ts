export const designTokens = {
  color: {
    primary: {
      600: "#4CAF93",
      500: "#57C2A1",
      400: "#6BD0B1",
      200: "#DFF4ED",
      50: "#F3FBF8",
    },
    secondary: {
      600: "#5EA8E8",
      200: "#D7EBFB",
    },
    neutral: {
      white: "#FFFFFF",
      50: "#F8FAFA",
      100: "#F1F3F4",
      200: "#E3E7E9",
      300: "#CBD2D6",
      600: "#6A7075",
      800: "#353A3D",
      black: "#1F1F1F",
    },
    support: {
      success: "#4CC27E",
      warning: "#FFB56B",
      error: "#E57373",
      error700: "#D96565",
      error800: "#C05656",
      info: "#6DB7F5",
    },
    skinTone: {
      1: "#F1D2C2",
      2: "#E7C3A5",
      3: "#D9AE8B",
      4: "#C89A75",
    },
  },
  typography: {
    fontFamily: {
      sans: ["Dana", "IRANYekan", "Estedad", "Vazir", "Tahoma", "sans-serif"],
    },
    scale: {
      h1: { fontSize: 24, lineHeight: 1.3, fontWeight: 600 },
      h2: { fontSize: 20, lineHeight: 1.3, fontWeight: 500 },
      h3: { fontSize: 18, lineHeight: 1.3, fontWeight: 500 },
      body1: { fontSize: 16, lineHeight: 1.5, fontWeight: 400 },
      body2: { fontSize: 14, lineHeight: 1.5, fontWeight: 400 },
      caption: { fontSize: 12, lineHeight: 1.6, fontWeight: 300 },
    },
  },
  spacing: {
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 24,
    6: 32,
    7: 48,
    screenPadding: 16,
    headerHeight: 56,
    bottomNavHeight: 64,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    card: 12,
    button: 10,
  },
  shadow: {
    soft: "0px 2px 6px rgba(0, 0, 0, 0.06)",
  },
  iconography: {
    style: "outline",
    colored: false,
    family: ["Feather", "Heroicons"],
  },
  components: {
    button: {
      radius: {
        default: 10,
        circular: "50%",
      },
      padding: {
        md: { y: 12, x: 16 },
        lg: { y: 14, x: 20 },
        icon: 10,
      },
      label: {
        fontSize: 14,
        fontWeight: 500,
        textTransform: "none",
      },
      states: {
        primary: {
          default: "#4CAF93",
          hover: "#46A786",
          pressed: "#3D9276",
          disabledOpacity: 0.45,
        },
      },
    },
    card: {
      radius: 12,
      padding: 16,
      gap: 12,
      shadow: "0 2px 6px rgba(0, 0, 0, 0.05)",
      variants: {
        default: "#FFFFFF",
        elevated: "#FFFFFF",
        highlighted: "#F3FBF8",
      },
      states: {
        hoverShadow: "0 8px 16px rgba(0, 0, 0, 0.08)",
        pressedScale: 0.98,
        selectedBorder: "#57C2A1",
      },
      client: {
        avatarSize: 48,
        minHeight: 96,
      },
      analysis: {
        imageRadius: 12,
        beforeAfterGap: 4,
      },
    },
    modal: {
      maxWidthDesktop: 480,
      widthMobile: "90%",
      radius: 16,
      padding: 24,
      overlay: "rgba(0, 0, 0, 0.45)",
      shadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
    },
    sheet: {
      radiusTop: 20,
      maxHeightVh: 80,
      handle: {
        width: 36,
        height: 4,
      },
    },
    form: {
      fieldHeight: 44,
      radius: 10,
      label: {
        fontSize: 14,
        fontWeight: 500,
      },
      helper: {
        fontSize: 12,
        fontWeight: 400,
      },
      textarea: {
        minHeight: 100,
      },
      checkbox: {
        size: 20,
        radius: 6,
      },
      switch: {
        track: { width: 32, height: 18 },
        thumb: 16,
      },
      states: {
        defaultBorder: "#E3E7E9",
        focusBorder: "#57C2A1",
        focusRing: "rgba(87, 194, 161, 0.15)",
        errorBorder: "#E57373",
        disabledBackground: "#F1F3F4",
      },
      validationMessages: {
        requiredSkinType: "لطفا نوع پوست را انتخاب کنید.",
        noFutureDate: "تاریخ آینده قابل انتخاب نیست.",
        numberRange: "عدد باید بین 0 تا 10 باشد.",
        requiredImage: "آپلود عکس ضروری است.",
        invalidValue: "لطفا یک مقدار معتبر وارد کنید.",
      },
    },
  },
} as const;

export type DesignTokens = typeof designTokens;
