
import App from '@/App';
import AdminLayout from '@/Layout/AdminLayout';
import About from '@/Pages/AboutPages/About';
import AdminAnalisctic from '@/Pages/Admin/AdminAnalisctic';
import Login from '@/Pages/login/login';
import Verify from '@/Pages/verify/verify';
// import Register from '@/Pages/registration/registration';
import { createBrowserRouter } from 'react-router';

const Router = createBrowserRouter([
    {
        Component: App,
        path: "/",
        children: [
            {
                Component: About,
                path: "about"
            }
        ]
    },
    {

        Component: AdminLayout,
        path: "/admin",
        children: [
            {
                Component: AdminAnalisctic,
                path: "adminAnalistic"
            }
        ]
    },
    {
        Component: Login,
        path: "/login",
    },
    {
        Component: Verify,
        path: "/verify"
    }


])

export default Router;