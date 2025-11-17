import { createBrowserRouter } from "react-router-dom";
import Layout from "../component/layout/Layout";
import LandingPage from "../pages/LandingPage";

const MainRouter = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
    ],
  },
]);

export default MainRouter;
