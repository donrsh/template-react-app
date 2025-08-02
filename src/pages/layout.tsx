import {
  Box,
  IconButton,
  Link,
  Stack,
  Tooltip,
  Typography,
  Popover,
  Divider,
  Button,
} from "@mui/material";
import { Link as RouterLink, NavLink, Outlet } from "react-router";
import MainLayout from "~/libs/layouts/MainLayout";
import { useAuth0 } from "@auth0/auth0-react";
import { IoMdLogIn, IoMdLogOut } from "react-icons/io";
import useToggler from "~libs/hooks/useToggler";
import { useRef } from "react";
import {
  createComponentGroupWithMain,
  createComponentGroup,
} from "~/libs/util/createComponents";
import {
  BsAirplane as Page1Icon,
  BsCreditCard as Page2Icon,
} from "react-icons/bs";
import cx from "clsx";

const Sub = createComponentGroup({
  UnauthenticatedHint: () => {
    const { loginWithRedirect } = useAuth0();

    return (
      <Stack height="100%" justifyContent="center" alignItems="center">
        <Typography color="textDisabled">
          Please <Link onClick={() => loginWithRedirect()}>login</Link> to
          continue
        </Typography>
      </Stack>
    );
  },
});

const [AppTitle, AppTitleG] = createComponentGroupWithMain(
  () => {
    return (
      <Stack direction="row" alignItems="center" gap={1} px={2} py={2}>
        <RouterLink to="/">My App</RouterLink>
        <Box flexGrow={1} />
        <AppTitleG.UserInfo />
      </Stack>
    );
  },
  {
    UserInfo: () => {
      const { loginWithRedirect, logout, user, isAuthenticated, isLoading } =
        useAuth0();

      const userDetail = useToggler();
      const avatarRef = useRef<HTMLElement>(null!);

      if (isLoading) return null;

      if (!isAuthenticated)
        return (
          <Tooltip title="登入">
            <IconButton onClick={() => loginWithRedirect()}>
              <IoMdLogIn />
            </IconButton>
          </Tooltip>
        );

      return (
        <>
          <img
            ref={avatarRef as any}
            src={user?.picture}
            alt=""
            className="w-6 h-6 rounded-full"
            onClick={userDetail.toggle}
          />
          {userDetail.on && (
            <Popover
              open
              onClose={userDetail.close}
              anchorEl={avatarRef.current}
              anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            >
              <Stack gap={1} p={1} minWidth={200}>
                <Typography sx={{ my: 0.5, px: 1 }}>
                  {user?.nickname ?? user?.name}
                </Typography>

                <Divider />

                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="flex-end"
                  gap={1}
                >
                  <Button
                    onClick={() => logout()}
                    startIcon={<IoMdLogOut />}
                    variant="outlined"
                    size="small"
                  >
                    登出
                  </Button>
                </Stack>
              </Stack>
            </Popover>
          )}
        </>
      );
    },
  }
);

const [Nav, NavG] = createComponentGroupWithMain(
  () => {
    return (
      <Box px={2} py={1}>
        <NavG.Group
          name="Group 1"
          items={
            <>
              <NavG.Item name="Page 1" path="/page-1" icon={<Page1Icon />} />
              <NavG.Item name="Page 2" path="/page-2" icon={<Page2Icon />} />
            </>
          }
        />
      </Box>
    );
  },
  {
    Group: ({ name, items }: { name: string; items: React.ReactNode }) => {
      return (
        <Box mt={1} mb={1.5}>
          <Typography variant="body2" sx={{ color: "GrayText", mb: 0.5 }}>
            {name}
          </Typography>
          <Stack mt={0.5}>{items}</Stack>
        </Box>
      );
    },

    Item: ({
      name,
      icon,
      path,
    }: {
      name: string;
      icon?: React.ReactNode;
      path: string;
    }) => {
      return (
        <NavLink to={path}>
          {({ isActive }) => {
            return (
              <Stack
                direction="row"
                alignItems="center"
                gap={1}
                py={1}
                className={cx(
                  "hover:bg-gray-200 rounded-sm p-1",
                  isActive && "!bg-gray-300"
                )}
              >
                {icon}
                <Typography variant="body2">{name}</Typography>
              </Stack>
            );
          }}
        </NavLink>
      );
    },
  }
);

const Layout = () => {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) return null;

  return (
    <MainLayout
      left={
        <Box className="bg-gray-100" height="100%" width="100%">
          <AppTitle />
          <Nav />
        </Box>
      }
      main={isAuthenticated ? <Outlet /> : <Sub.UnauthenticatedHint />}
      right={<Box className="bg-gray-100" height="100%" width="100%"></Box>}
    />
  );
};

export default Layout;
