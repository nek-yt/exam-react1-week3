// router.js
import { lazy } from 'react';

export const Home = lazy(() => import('../pages/Home/Home'));
export const Blog = lazy(() => import('../pages/Blog/Blog'));
export const Contact = lazy(() => import('../pages/Contact/Contact'));
export const Categories = lazy(() => import('../pages/Categories/Categories'));
export const Service = lazy(() => import('../pages/Service/Service'));