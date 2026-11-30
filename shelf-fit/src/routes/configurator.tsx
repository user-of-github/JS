import { createFileRoute } from '@tanstack/react-router';
import React from 'react';
import { APP_ROUTES } from '../shared/constants/routes';

const Configurator: React.FC = ()=>  {
  return <div>Hello "/"!</div>;
}

export const Route = createFileRoute(APP_ROUTES.CONFIGURATOR)({
  component: Configurator,
});
