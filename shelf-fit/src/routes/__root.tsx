import { Outlet, createRootRoute } from '@tanstack/react-router';
import { NavigationBar } from '../shared/navigation/navbar';

const RootLayout = () => (
  <div className='container w-full flex flex-col m-auto'>
    <NavigationBar />
    <hr />
    <Outlet />
  </div>
);

export const Route = createRootRoute({ component: RootLayout });
