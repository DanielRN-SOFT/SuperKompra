import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const Producto = ({ product }) => {
  return (
    <Card className="my-3 p-3 rounded">
      <Link to={`/producto/${product._id}`}>
        <Card.Img className="cursor-pointer" src={product.image}></Card.Img>
      </Link>

      <Card.Body>
        <Card.Text>{product.name}</Card.Text>
        <Card.Text className="fs-2">
          <strong>${product.price}</strong>
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Producto;
