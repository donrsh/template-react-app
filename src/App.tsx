import { RouterProvider } from "react-router";
import router from "~/routes";
import { ThemeProvider } from "@mui/material";
import theme from "~/libs/mui/theme";
import { CssBaseline } from "@mui/material";
import { Auth0Provider } from "@auth0/auth0-react";
import "@fontsource/geist-sans/400.css";
import "@fontsource/geist-sans/500.css";
import "@fontsource/geist-sans/700.css";

function App() {
  return (
    <Auth0Provider
      domain={import.meta.env.VITE_AUTH0_DOMAIN}
      clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
      authorizationParams={{
        redirect_uri: window.location.origin,
        connection: "email",
      }}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RouterProvider router={router} />
      </ThemeProvider>
    </Auth0Provider>
  );
}

export default App;
