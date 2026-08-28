import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home/Home.tsx";
import { ROUTES } from "./routePaths";
import Layout from "./components/Layout/Layout.tsx";
import Squad from "./pages/Squad/Squad.tsx";
import Tactics from "./pages/Tactics/Tactics.tsx";
import Transfers from "./pages/Transfers/Transfers.tsx";
import Scouting from "./pages/Scouting/Scouting.tsx";
import Notes from "./pages/Notes/Notes.tsx";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: ROUTES.home, element: <Home /> },
      { path: ROUTES.squad, element: <Squad /> },
      { path: ROUTES.tactics, element: <Tactics /> },
      { path: ROUTES.transfers, element: <Transfers /> },
      { path: ROUTES.scouting, element: <Scouting /> },
      { path: ROUTES.notes, element: <Notes /> },
    ],
  },
]);
