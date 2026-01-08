import Slider from "react-slick";
import { NavLink } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import FavoriteButton from "./FavoriteButton";

interface Props {
  item: any;
  carousel?: boolean;
  favorite?: boolean;
}

const PropertyCard = ({ item, carousel }: Props) => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <NavLink to={`/details/${item?.id}`} className="property-card">
      <div className="property-card-image">
        {item?.images && carousel === true ? (
          <Slider {...settings}>
            {item?.images?.map((image: any) => (
              <div key={image.key} className="image">
                <img src={image.imageUrl} alt={item?.name} />
              </div>
            ))}
          </Slider>
        ) : (
          item?.images[0].imageUrl && (
            <img src={item?.images[0].imageUrl} alt={item?.name} />
          )
        )}
        {item?.status && item.status === "RECENT" ? (
          <span className="status">Recent</span>
        ) : null}
      </div>
      <div className="property-card-content">
        <FavoriteButton id={item?.id} />
        <h2>{item?.name}</h2>
        <p>{item?.physicalAddress}</p>
        <div className="token">
          <div className="token-left">
            {item?.availableTokens && item?.availableTokens >= 0 ? (
              <span className="badge available">Available</span>
            ) : (
              <span className="badge close">Close</span>
            )}
          </div>
          <div className="token-right">
            <ul>
              <li>Token start at</li>
              <li>
                {item?.tokenCurrencyValue}
                {item?.tokenCurrencyUnit}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </NavLink>
  );
};

export default PropertyCard;
