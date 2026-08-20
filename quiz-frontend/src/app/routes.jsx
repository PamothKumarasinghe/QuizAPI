import { createBrowserRouter, Outlet } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Start from '../components/Start';
import Quiz from '../components/Quiz';
import Results from '../components/Results';
import Admin from '../components/Admin';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIyIiBmaWxsPSIjREREREREIi8+Cjwvc3ZnPg==')]">
      <Navigation />
      <main className="flex-1 flex w-full">
        <Outlet />
      </main>
    </div>
  );
};

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Start },
      { path: "quiz", Component: Quiz },
      { path: "results", Component: Results },
      { path: "admin", Component: Admin }
    ],
  },
]);
