import { createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen.ts';

export const appRouter = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultStaleTime: 5000,
  scrollRestoration: true,
});
