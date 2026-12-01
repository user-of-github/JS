import { Outlet, createRootRoute } from '@tanstack/react-router';
import { NavigationBar } from '../../shared/navigation/navbar.tsx';

const RootLayout = () => (
  <div className='container w-full flex flex-col m-auto mx-auto!'>
    <NavigationBar />
    <Outlet />
  </div>
);

export const Route = createRootRoute({ component: RootLayout });
