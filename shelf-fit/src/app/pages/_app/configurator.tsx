import React from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { Configurator } from '../../features/configurator/configurator.tsx';

const ConfiguratorPage: React.FC = () => {
  return <Configurator />;
};

export const Route = createFileRoute('/_app/configurator')({
  component: ConfiguratorPage,
});
