import { createBrowserRouter } from "react-router-dom";

import Layout from "./components/Layout";
import Feed from "./components/Feed";
import { loader } from "./Routes/loader";
import { action } from "./Routes/postAction";
import ErrorPage from "./Routes/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    loader: loader,
    action: action,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Feed />,
      },
    ],
  },
]);

export default router;