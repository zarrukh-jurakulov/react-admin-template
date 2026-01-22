import {Navigate, Outlet} from "react-router";

const token = true

const PrivateRouter = () => {
    return (
        token ? <Outlet/> : <Navigate to={"/login"} replace={true}/>
    );
};

export default PrivateRouter;