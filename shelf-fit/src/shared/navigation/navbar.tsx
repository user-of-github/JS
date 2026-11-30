import React from 'react';
import { Link } from '@tanstack/react-router';
import { APP_ROUTES } from '../constants/routes';

export const NavigationBar: React.FC = () => {
  return (
    <nav className='w-full flex gap-x-2'>
      <Link to={APP_ROUTES.HOME}>Home</Link>
      <Link to={APP_ROUTES.CONFIGURATOR}>Configurator</Link>
      <Link to={APP_ROUTES.ABOUT}>About</Link>
    </nav>
  );
};
