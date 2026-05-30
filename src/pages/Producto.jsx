import { Card } from "react-bootstrap";

const Producto = ({ product }) => {
  return (
    <Card className="my-3 p-3 rounded">
      <Card.Img src={product.image}></Card.Img>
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
