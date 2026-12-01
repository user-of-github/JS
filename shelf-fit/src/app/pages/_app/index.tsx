import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const Index: React.FC = () => {
  return <div>Hello "INDEX"!</div>;
};

export const Route = createFileRoute('/_app/')({
  component: Index,
});
