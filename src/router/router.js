import { createBrowserRouter } from "react-router";
import Layout from "../pages/Layout";
import BoardList from "../pages/board/BoardList";
import LoginForm from "../pages/login/LoginForm";
import BoardDetail from "../pages/board/BoardDetail";
import BoardWrite from "../pages/board/BoardWrite";
import ListPage from "../pages/admin/ListPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: BoardList },
      {
        path: "board",
        children: [
          { index: true, Component: BoardList },
          { path: ":noticeId", Component: BoardDetail },
          { path: "add", Component: BoardWrite },
        ],
      },
      {
        path: "admin", 
        Component: ListPage,
      },
    ],
  },
  {
    path: "login",
    Component: LoginForm,
  },
]);
