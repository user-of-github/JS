import React from 'react';
import { Link } from '@tanstack/react-router';

export const NavigationBar: React.FC = () => {
  return (
    <nav className='w-full flex gap-x-2 px-4! py-4! border-b-gray-600 border-b'>
      <Link to='/'>Home</Link>
      <Link to='/configurator'>Configurator</Link>
      <Link to='/about'>About</Link>
    </nav>
  );
};
