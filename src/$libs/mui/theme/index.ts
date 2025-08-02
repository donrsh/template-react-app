import { createTheme } from "@mui/material";
import { stone } from "./colors";

const theme = createTheme({
  typography: {
    fontFamily: "'Geist Sans', sans-serif",
  },
  palette: {
    primary: {
      main: "#111",
    },
    secondary: {
      main: stone["500"],
      light: stone["200"],
      dark: stone["800"],
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        variant: "contained",
        size: "small",
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
        },
      },
    },
    MuiIconButton: {
      defaultProps: {
        size: "small",
      },
    },
  },
});

export default theme;
