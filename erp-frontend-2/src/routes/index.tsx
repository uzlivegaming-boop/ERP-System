import { createBrowserRouter } from "react-router-dom";
import { DashboardLayout } from "../layouts/dashboard";
import Analytics from "../pages/Analytics";
import Attendance from "../pages/Attendance";
import Branches from "../pages/Branches";
import Courses from "../pages/Courses";
import Employees from "../pages/Employees";
import Finance from "../pages/Finance";
import Groups from "../pages/Groups";
import Home from "../pages/Home";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import Settings from "../pages/Settings";
import Students from "../pages/Students";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "analytics",
        element: <Analytics />,
      },
      {
        path: "students",
        element: <Students />,
      },
      {
        path: "groups",
        element: <Groups />,
      },
      {
        path: "courses",
        element: <Courses />,
      },
      {
        path: "attendance",
        element: <Attendance />,
      },
      {
        path: "employees",
        element: <Employees />,
      },
      {
        path: "branches",
        element: <Branches />,
      },
      {
        path: "finance",
        element: <Finance />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
