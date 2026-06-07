import { useParams, Link } from "react-router-dom";
import products from "../products";
import Rating from "./Rating";
import { ImPriceTag } from "react-icons/im";
import { GrStatusInfoSmall } from "react-icons/gr";
import { FaShoppingCart } from "react-icons/fa";
import { AiFillProduct } from "react-icons/ai";
import { FaEnvelopeOpenText } from "react-icons/fa6";

const ProductoDetalle = () => {
  const { id: productoId } = useParams();
  const product = products.find((p) => p._id == productoId);
  console.log(product);
  return (
    <div className="grid grid-cols-1  md:grid-cols-3 p-10 gap-10">
      <div>
        <img
          className="rounded-2xl shadow"
          src={product.image}
          alt={product.name}
        />
      </div>
      <div>
        <div className="border-b-2 p-2">
          <ul className="list rounded-box shadow-md">
            <li className="p-4 pb-2 text-3xl text-primary font-bold">
              <p className="font-sans tracking-wide font-bold">
                <AiFillProduct className="inline mx-2" />
                {product.name}
              </p>
            </li>

            <li className="list-row border-b-2 rounded-none">
              <div>
                <div>
                  <p className="text-lg">
                    <span className="text-secondary tracking-wide">
                      <ImPriceTag className="inline mx-2" /> Precio:{" "}
                    </span>
                    <div class="badge badge-secondary"> ${product.price}</div>
                  </p>
                </div>
              </div>
            </li>

            <li className="list-row">
              <div>
                <div>
                  <p className="text-lg">
                    {" "}
                    <span className="text-secondary tracking-wide">
                      <FaEnvelopeOpenText className="inline mx-2" />
                      Descripción:{" "}
                    </span>{" "}
                    {product.description}
                  </p>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div>
        <ul className="list  bg-base-100 rounded-box shadow-md">
          <li className="list-row">
            <div>
              <div>
                <p className="text-lg">
                  <span className="text-secondary tracking-wide">
                    {" "}
                    <ImPriceTag className="inline mx-2" />
                    Precio:{" "}
                  </span>
                  ${product.price}
                </p>
              </div>
            </div>
          </li>

          <li className="list-row">
            <div>
              <div>
                <p className="text-lg">
                  {" "}
                  <span className="text-secondary tracking-wide">
                    <GrStatusInfoSmall className="inline mx-2" />
                    Estado:{" "}
                  </span>{" "}
                  {product.countInStock > 0 ? "En Bodega" : "No hay existencia"}
                </p>
              </div>
            </div>
          </li>

          <li className="list-row">
            <div className="flex">
              <Rating value={product.rating} text={product.numReviews} />
            </div>
          </li>

          <li className="list-row">
            <button className="btn btn-secondary">
              {" "}
              <FaShoppingCart className="inline mx-1" />
              Agregar a el carrito
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ProductoDetalle;
