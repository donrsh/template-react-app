import { Stack, Typography } from "@mui/material";

function PageNotFound() {
  return (
    <Stack height="100%" justifyContent="center" alignItems="center">
      <Typography variant="h4" color="error">
        Page Not Found
      </Typography>
    </Stack>
  );
}

export default PageNotFound;
