import React, { useEffect, useState } from "react";
import BaseLayout from "../../Layouts/UnAuthenticated/BaseLayout";
import PropertyCard from "../../../components/PropertyCard";
import { getAllProperties } from "../../../services/properties";
import LoadingSpinner from "../../../components/LoadingSpinner";
const MarketPlacePage: React.FC = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  return (
    <BaseLayout>
      <div className="marketplace">
        <div className="marketplace-search">
          <img src="/img/building-2.jpg" alt="gidify" />
          <div className="marketplace-search-inner">
            <h1>Marketplace</h1>
            <p>Do your search here</p>
            <div className="search">
              <div className="search-item input">
                <img src="/img/magnifying-glass.svg" alt="icon" />
                <input type="text" placeholder="Start your search" />
              </div>
              <div className="search-item submit">
                <button>Go</button>
              </div>
            </div>
          </div>
        </div>
        <div className="marketplace-listing">
          <div className="marketplace-listing-title">
            <h3>{properties.length} Listing(s)</h3>
          </div>
          <div className="lists list">
            {loading ? (
              <LoadingSpinner text="Loading..." />
            ) : (
              properties.map((property: any) => (
                <PropertyCard
                  key={property?.id}
                  item={property}
                  carousel={true}
                />
              ))
            )}
          </div>
          {!loading ? (
            <div className="load-more">
              <button className="btn-primary">
                <span>Load more</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </BaseLayout>
  );
};

export default MarketPlacePage;
