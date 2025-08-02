import { createBrowserRouter, type RouteObject } from "react-router";
import HomePage from "~/pages/$index";
import RootLayout from "~/pages/layout";
import PageNotFound from "~/libs/components/PageNotFound";

const routes: RouteObject[] = [
  {
    Component: RootLayout,
    children: [
      {
        path: "/",
        Component: HomePage,
      },
      {
        path: "*",
        Component: PageNotFound,
      },
    ],
  },
];

export default createBrowserRouter(routes);
