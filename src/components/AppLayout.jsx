
import { createBrowserRouter,RouterProvider, Outlet } from 'react-router-dom';
import Body from './Body'
import Dashboard from './Dashboard';
import ErrorPage from './ErrorPage';
import ContactUs from './ContactUs';
import DataDownload from './DataDownload';
import AboutUs from './AboutUs';
import MapComponent from './MapComponent';
import Home from './Home';
    const AppLayout = () => {
    const appRouter = createBrowserRouter([
        {
            path: '/',
            element: (<Body>
                <Outlet />
            </Body>),

            children: [
                {
                    path: '/',
                    element: <Home />
                },
                
       
                {
                    path:'/contact',
                    element:<ContactUs />
                },
                {
                    path:'/datadownload',
                    element:<DataDownload />
                },
                {
                    path:'/about',
                    element:<AboutUs />
                },
                {
                    path:'/map',
                    element:<MapComponent />
                },
                
                
            ],
            
            errorElement: <ErrorPage />

        },
       
    ])
    return (
        <div className="app">
            <RouterProvider router={appRouter} />
        </div>
    )
}





export default AppLayout;