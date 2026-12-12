/*
  App.jsx
  Contains React Router for navigation

  References:
  - Routing: https://www.w3schools.com/react/react_router.asp
  - Scroll Restoration: https://reactrouter.com/api/components/ScrollRestoration
*/

import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
  Outlet,
  Link,
  ScrollRestoration,
} from "react-router-dom";
import StyleGuide from "./pages/StyleGuide";
import Homepage from "./pages/Homepage";
import Thread from "./pages/Thread";
import Euodia from "./pages/Euodia";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route
      element={
        <>
          <ScrollRestoration />
          {/* Navigation Bar */}
          {/* <nav>
            <Link to="/">Style Guide</Link>
          </nav> */}
          <Outlet />
        </>
      }
    >
      {/* Routes */}
      <Route path="/style-guide" element={<StyleGuide />} />
      <Route path="/" element={<Homepage />} />
      <Route path="/thread" element={<Thread />} />
      <Route path="/euodia" element={<Euodia />} />
    </Route>,
  ),
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
