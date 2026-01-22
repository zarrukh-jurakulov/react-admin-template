import {createBrowserRouter} from "react-router";
import PrivateRouter from "./private-router.tsx";
import {lazy, Suspense} from "react";
import RootLayout from "../layout/layout.tsx";
import SuspenseLoading from "../../shared/components/SuspenseLoading.tsx";

const withSuspense = (children: React.ReactNode) => {
    return <Suspense fallback={<SuspenseLoading />}>{children}</Suspense>
}

const Home = lazy(() => import('../../pages/Home/Home.tsx'))
const Login = lazy(() => import('../../pages/Login/Login.tsx'))

const routes = createBrowserRouter([
    {
        element: <PrivateRouter/>,
        children: [
            {
                element: <RootLayout/>,
                children: [
                    {
                        path: "/",
                        element: withSuspense(<Home/>)
                    }
                ]
            }
        ]
    },
    {
        element: withSuspense(<Login />),
        path: "/login"
    }
])

export default routes;