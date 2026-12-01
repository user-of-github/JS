import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const About: React.FC = () => {
  return <div>Hello "ABOUT"!</div>;
};

export const Route = createFileRoute('/_app/about')({
  component: About,
});
