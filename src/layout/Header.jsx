import {
  Container,
  Nav,
  Navbar,
  NavbarCollapse,
  NavDropdown,
} from "react-bootstrap";
import logo from "../assets/superKompra.png";
import { FaCartShopping, FaUser } from "react-icons/fa6";
const Header = () => {
  return (
    <>
      <Navbar collapseOnSelect expand="md" bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">
            <img src={logo} className="w-25 h-25" alt="Logo de SuperKompra" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link className="flex" href="#home">
                <FaCartShopping />
                Carrito
              </Nav.Link>
              <Nav.Link href="#link">
                <FaUser />
                Login
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
