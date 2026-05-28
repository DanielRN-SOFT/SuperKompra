import { Row, Col, Container } from "react-bootstrap";
const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <>
      <footer>
        <Container fluid className="bg bg-dark text-secondary">
          <Row>
            <Col className="p-5">
              SuperKompra <br /> Calle 13
            </Col>
            <Col className="p-5">&copy; {year}</Col>
          </Row>
        </Container>
      </footer>
    </>
  );
};

export default Footer;
