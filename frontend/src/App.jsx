import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Profile from "./pages/Profile";
import Projects from "./pages/Profile";
import Search from "./pages/Search";
import Header from "./components/Header";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Profile />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </BrowserRouter>
  );
}
