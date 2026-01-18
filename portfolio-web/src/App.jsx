import { Routes, Route } from "react-router-dom";
import Portfolio from "./pages/Portfolio";
import CardPage from "./pages/CardPage";
import Layout from "./layout/Layout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<CardPage />} />
      <Route path="/portfolio" element={<Portfolio />} />
    </Routes>
  );
}

export default App;
