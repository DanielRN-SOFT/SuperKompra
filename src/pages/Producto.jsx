import { Link } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import { AiFillProduct } from "react-icons/ai";

const Producto = ({ product }) => {
  console.log(product);
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <Link to={`/producto/${product._id}`}>
          <img className="cursor-pointer" src={product.image} alt="Shoes" />
        </Link>
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          <AiFillProduct className="inline" />
          {product.name}{" "}
          <div className="badge badge-secondary">${product.price}</div>
        </h2>
        <p>{product.description}</p>

        <div className="card-actions mt-1">
          <Link to={`/producto/${product._id}`} className="btn btn-primary">
            <FaEye className="inline mx-1" />
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Producto;
