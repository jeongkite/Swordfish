import { BrowserRouter, Route, Routes } from "react-router-dom";
import Landing from "../pages/Landing";

import Staking from "../pages/Staking";
import Restaking from "../pages/Restaking";
import Admin from "../pages/Admin";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dksfwne3m2" element={<Admin />} />
        <Route path="/earning" element={<Staking />} />
        <Route path="/restaking" element={<Restaking />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
