import { Outlet } from "react-router-dom";

const Auth = () => {
    return(
        <div>
            <p>Página de verificação</p>
            <Outlet />
        </div>

    );
};

export default Auth;