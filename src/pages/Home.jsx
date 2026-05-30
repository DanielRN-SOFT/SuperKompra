import { Row, Col } from "react-bootstrap";
import products from "../products";
import Producto from "./Producto";
const Home = () => {
  return (
    <>
      <div className="text-center p-5">
        <h1>Ultimos Productos</h1>
      </div>

      <Row className="justify-content-center aling-items-center">
        {products.map((product) => {
          return (
            <Col className="" key={product._id} sm="12" md="6" lg="4" xl="3">
              <Producto product={product} />
            </Col>
          );
        })}
      </Row>
    </>
  );
};

export default Home;
