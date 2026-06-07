import logo from "../assets/superKompra.png";
import { FaCartShopping, FaUser } from "react-icons/fa6";
import { NavLink, Link } from "react-router-dom";
const Header = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm p-5">
      <div className="flex-1">
        <Link>
          <img src={logo} alt="" />
        </Link>
      </div>
      <div className="flex-none">
        <div className="dropdown dropdown-end mx-4">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <div className="indicator">
              <FaCartShopping className="text-2xl" />
              <span className="badge badge-sm indicator-item">8</span>
            </div>
          </div>
          <div
            tabIndex={0}
            className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow"
          >
            <div className="card-body">
              <span className="text-lg font-bold">8 Items</span>
              <span className="text-info">Subtotal: $999</span>
              <div className="card-actions">
                <button className="btn btn-primary btn-block">Ver carrito</button>
              </div>
            </div>
          </div>
        </div>
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="">
              <Link>
                {" "}
                <FaUser className="text-2xl" />
              </Link>
            </div>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a className="justify-between">
                Profile
                <span className="badge">New</span>
              </a>
            </li>
            <li>
              <a>Settings</a>
            </li>
            <li>
              <a>Logout</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
