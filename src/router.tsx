import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import FeedPage from "./pages/FeedPage";
import ProfilePage from "./pages/ProfilePage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <LoginPage/>
            },
            {
                path: "/register",
                element: <RegisterPage/>
            },
               {
                path: "/feed",
                element: <FeedPage/>
            },
               {
                path: "/profile",
                element: <ProfilePage/>
            },
        ]
    }
])

export default router