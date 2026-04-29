import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Browse } from "./pages/Browse";
import { BookDetail } from "./pages/BookDetail";
import { Dashboard } from "./pages/Dashboard";
import { AddBook } from "./pages/AddBook";
import { Messages } from "./pages/Messages";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "browse", Component: Browse },
      { path: "book/:id", Component: BookDetail },
      { path: "dashboard", Component: Dashboard },
      { path: "add-book", Component: AddBook },
      { path: "messages", Component: Messages },
      { path: "*", Component: NotFound },
    ],
  },
]);
