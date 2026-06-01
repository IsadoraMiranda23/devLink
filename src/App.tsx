import { createBrowserRouter } from "react-router";
import { Login } from "./pages/login";
import { Home } from "./pages/home";
import { Adm } from "./pages/adm";
import { Networks } from "./pages/networks";
import { Private } from "./routes/private";
import { ErrorPage } from "./pages/error";

const router = createBrowserRouter([
  {
    path: '/',
    element:<Private><Home/></Private> 
  },
    {
    path: '/login',
    element:<Private><Login/></Private> 
  },
    {
    path: '/adm',
    element: <Private> <Adm/> </Private>
  },
    {
    path: '/adm/social',
    element: <Private><Networks/></Private>
  },
   {
    path: '*',
    element: <ErrorPage/>
  }

])
export {router};