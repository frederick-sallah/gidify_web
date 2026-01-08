import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
//import { Link, NavLink } from "react-router-dom";
import { getPropertyDetails } from "../../../services/properties";
import { getAllProperties } from "../../../services/properties";
import BaseLayout from "../../Layouts/UnAuthenticated/BaseLayout";
import LocationDot from "../../../components/Icons/LocationDot";
import BedFront from "../../../components/Icons/BedFront";
import Bath from "../../../components/Icons/Bath";
import SquareFeet from "../../../components/Icons/SquareFeet";
import LoadingSpinner from "../../../components/LoadingSpinner";
import PropertyCard from "../../../components/PropertyCard";
import { SlideshowLightbox, initLightboxJS } from "lightbox.js-react";
//import "lightbox.js-react/dist/index.css"; // Ensure the CSS is imported
import FavoriteButton from "../../../components/FavoriteButton";
//import Kitchen from "../../../components/Icons/Kitchen";
//import Balcony from "../../../components/Icons/Balcony";
//import Parking from "../../../components/Icons/Parking";

const PropertyDetailsPage: React.FC = () => {
  const { id } = useParams();
  const [property, setProperty] = useState<any[]>([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [startingIndex, setStartingIndex] = useState(0);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const data = await getPropertyDetails({ id });
        console.log(data);
        setProperty(data);
        setLoading(false);
      } catch (err: any) {
        setError(err);
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const data = await getAllProperties();
        setProperties(data);
        setLoading(false);
      } catch (err: any) {
        setError(err);
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  useEffect(() => {
    initLightboxJS("Insert License key", "Insert plan type here");
  });

  const openLightbox = () => {
    setIsOpen(true);
    setStartingIndex(0);
  };

  const closeLightbox = () => {
    setIsOpen(false);
  };

  return (
    <BaseLayout>
      <div className="property-details">
        <div className="property-details-content">
          {property?.images ? (
            <div className="images">
              <div className="images-main">
                <img src={property?.images[0].imageUrl} alt={property.name} />
                <FavoriteButton id={property?.id} />
              </div>
              <div className="images-group">
                {property?.images?.length > 1 ? (
                  <div className="images-group-item">
                    <img
                      src={property?.images[1].imageUrl}
                      alt={property.name}
                    />
                  </div>
                ) : null}
                {property?.images?.length > 2 ? (
                  <div className="images-group-item">
                    <button className="more" onClick={openLightbox}>
                      <img
                        src={property?.images[2].imageUrl}
                        alt={property.name}
                      />
                      <span>{property.images?.length - 2}+</span>
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
          <div className="content">
            <div className="content-left">
              <div className="content-left-title">
                <h1>{property?.name}</h1>
                <p>
                  <LocationDot width={16} height={16} color={"#000"} />
                  <span>{property?.physicalAddress}</span>
                </p>
              </div>
              <div className="content-left-description">
                <h3>Description</h3>
                <p>{property?.description}</p>
              </div>
              <div className="content-left-overview">
                <h3>Overview</h3>
                <div className="content-left-overview-list">
                  <h4>Amenties</h4>
                  <ul>
                    <li>
                      <span className="icon">
                        <BedFront width={16} height={16} color={"#000"} />
                      </span>
                    </li>
                    <li>{property?.bed} Beds</li>
                  </ul>
                  <ul>
                    <li>
                      <span className="icon">
                        <Bath width={16} height={16} color={"#000"} />
                      </span>
                    </li>
                    <li>{property?.bath} Baths</li>
                  </ul>
                  <ul>
                    <li>
                      <span className="icon">
                        <SquareFeet width={16} height={16} color={"#000"} />
                      </span>
                    </li>
                    <li>{property?.size} sqft</li>
                  </ul>
                  {/* <ul>
                    <li>
                      <Kitchen width={16} height={16} color={"#000"} />
                    </li>
                    <li>1 Kitchen</li>
                  </ul>
                  <ul>
                    <li>
                      <Balcony width={16} height={16} color={"#000"} />
                    </li>
                    <li>Balcony</li>
                  </ul>
                  <ul>
                    <li>
                      <Parking width={16} height={16} color={"#000"} />
                    </li>
                    <li>Parking area</li>
                  </ul> */}
                </div>
              </div>
              <div className="content-left-financials">
                <h3>Financials</h3>
                <div className="content-left-financials-table">
                  <dl>
                    <dt>Total Investiment Value :</dt>
                    <dd>
                      {property?.propertyFinancials?.totalInvestmentValue}
                    </dd>
                  </dl>
                  <dl>
                    <dt>Management Fees: </dt>
                    <dd>{property?.propertyFinancials?.managementFees}</dd>
                  </dl>
                  <dl>
                    <dt>Property Taxes :</dt>
                    <dd>{property?.propertyFinancials?.propertyTaxes}</dd>
                  </dl>
                  <dl>
                    <dt>Rental Yield :</dt>
                    <dd>{property?.propertyFinancials?.rentalYield}</dd>
                  </dl>
                  {/* <dl>
                    <dt>Total tokens</dt>
                    <dd>{property.totalTokens}</dd>
                  </dl>
                  <dl>
                    <dt>Underlying asset price</dt>
                    <dd>{property.totalTokens}</dd>
                  </dl> */}
                </div>
              </div>
            </div>
            <div className="content-right">
              <div className="content-right-inner">
                <ul>
                  <li>Token start at :</li>
                  <li>
                    {property?.tokenCurrencyUnit}
                    {property?.tokenCurrencyValue}
                  </li>
                </ul>
                <ul>
                  <li>Token avaibility :</li>
                  <li>
                    {property.availableTokens ? (
                      <span className="badge available">Available</span>
                    ) : (
                      <span className="badge close">Close</span>
                    )}
                  </li>
                </ul>
                <ul>
                  <li>Property ID :</li>
                  <li>{property.digitalAddress}</li>
                </ul>
                <div className="buttons">
                  <NavLink to="/" className="btn-primary buy">
                    <span>Buy</span>
                  </NavLink>
                  <NavLink to="/" className="btn-primary sell">
                    <span>Sell</span>
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
          <div className="more-properties">
            <h2>Explore more properties</h2>
            <div className="more-properties-inner">
              {loading ? (
                <LoadingSpinner text="Loading..." />
              ) : (
                properties
                  .slice(0, 4)
                  .map((property: any) => (
                    <PropertyCard
                      key={property?.id}
                      item={property}
                      carousel={false}
                    />
                  ))
              )}
            </div>
          </div>
        </div>
      </div>
      {property?.images ? (
        <SlideshowLightbox
          open={isOpen} // Control visibility with the state variable
          onClose={closeLightbox} //
          images={property?.images}
          showThumbnails={true}
          startingSlideIndex={startingIndex}
        ></SlideshowLightbox>
      ) : null}
    </BaseLayout>
  );
};

export default PropertyDetailsPage;
