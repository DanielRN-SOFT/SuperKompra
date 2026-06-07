import { FaStar, FaStarHalf, FaRegStar } from "react-icons/fa6";
const Rating = ({ value, text }) => {
  return (
    <>
      <span>
        {value >= 1 ? (
          <FaStar className="text-primary" />
        ) : value >= 0.5 ? (
          <FaStarHalf className="text-primary" />
        ) : (
          <FaRegStar />
        )}
      </span>

      <span>
        {value >= 2 ? (
          <FaStar className="text-primary" />
        ) : value >= 1.5 ? (
          <FaStarHalf className="text-primary" />
        ) : (
          <FaRegStar />
        )}
      </span>

      <span>
        {value >= 3 ? (
          <FaStar className="text-primary" />
        ) : value >= 2.5 ? (
          <FaStarHalf className="text-primary" />
        ) : (
          <FaRegStar />
        )}
      </span>

      <span>
        {value >= 4 ? (
          <FaStar className="text-primary" />
        ) : value >= 3.5 ? (
          <FaStarHalf className="text-primary" />
        ) : (
          <FaRegStar />
        )}
      </span>

      <span>
        {value >= 5 ? (
          <FaStar className="text-primary" />
        ) : value >= 4.5 ? (
          <FaStarHalf className="text-primary" />
        ) : (
          <FaRegStar />
        )}
      </span>
      <div class="badge badge-primary mx-2">{text} Revisiones</div>
    </>
  );
};

export default Rating;
