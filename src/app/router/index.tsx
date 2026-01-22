import {RouterProvider} from "react-router";
import routes from "./routes.tsx";


const RouterWrapper = () => {
    return ( <RouterProvider router={routes} />
    );
};

export default RouterWrapper;