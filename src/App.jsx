import viteLogo from "./assets/vite.svg";
import { Container } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Header from "./layout/Header";
import Footer from "./layout/Footer";

const App = () => {
  return (
    <>
      <Header />

      <main className="p-5">
        <Container>
          <Outlet />
        </Container>
      </main>

      <Footer />
    </>
  );
};

export default App;
