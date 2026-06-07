import viteLogo from "./assets/vite.svg";
import { Outlet } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Header from "./layout/Header";
import Footer from "./layout/Footer";

const App = () => {
  return (
    <>
      <Header />

      <main className="bg-base-300">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default App;
