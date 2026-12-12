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
  ScrollRestoration,
} from "react-router-dom";
import StyleGuide from "./pages/StyleGuide";
import Homepage from "./pages/Homepage";
import Thread from "./pages/Thread";
import Euodia from "./pages/Euodia";
import Citations from "./pages/Citations";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./css/normalize.css";
import "./css/variables.css";
import "./css/main.css";

function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

function SiteLayout() {
  return (
    <div class="site">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Homepage />} />
        <Route path="/thread" element={<Thread />} />
        <Route path="/euodia" element={<Euodia />} />
      </Route>
      <Route path="/style-guide" element={<StyleGuide />} />
      <Route path="/citations" element={<Citations />} />
    </Route>,
  ),
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
