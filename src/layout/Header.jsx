import {
  Container,
  Nav,
  Navbar,
  NavbarCollapse,
  NavDropdown,
} from "react-bootstrap";
import logo from "../assets/superKompra.png";
import { FaCartShopping, FaUser } from "react-icons/fa6";
import { NavLink, Link } from "react-router-dom";
const Header = () => {
  return (
    <>
      <Navbar collapseOnSelect expand="md" bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand as={Link} to={"/"}>
            <img src={logo} alt="Logo de SuperKompra" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link className="gap-2" as={NavLink} to={"/carrito"}>
                <FaCartShopping />
                Carrito
              </Nav.Link>
              <Nav.Link as={NavLink} to={"/login"}>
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
