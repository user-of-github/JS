import { createFileRoute } from '@tanstack/react-router';
import React from 'react';
import { APP_ROUTES } from '../shared/constants/routes';

const About: React.FC = ()=>  {
  return <div>Hello "/"!</div>;
}

export const Route = createFileRoute(APP_ROUTES.ABOUT)({
  component: About,
});
