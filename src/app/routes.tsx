import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { Homepage } from "./components/Homepage";
import { PPDB } from "./components/PPDB";
import { Gallery } from "./components/Gallery";
import { AdminDashboard } from "./components/AdminDashboard";
import { NewsDetail } from "./components/NewsDetail";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Homepage },
      { path: "berita/:id", Component: NewsDetail },
      { path: "ppdb", Component: PPDB },
      { path: "galeri", Component: Gallery },
      { path: "admin", Component: AdminDashboard },
      { path: "*", Component: NotFound },
    ],
  },
]);
