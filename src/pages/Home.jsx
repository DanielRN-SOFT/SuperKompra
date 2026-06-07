import { FaCartArrowDown } from "react-icons/fa6";
import products from "../products";
import Producto from "./Producto";
const Home = () => {
  return (
    <>
      <div className="p-5">
        <h1 className="mx-5 text-center lg:text-start text-xl">Ultimos Productos</h1>
      </div>

      <div className="grid md:grid-cols-3 grid-cols-1 gap-4 place-items-center pb-10">
        {products.map((product) => {
          return <Producto product={product} />;
        })}
      </div>
    </>
  );
};

export default Home;
