import React, { useEffect, useState } from "react";
import BaseLayout from "../../Layouts/UnAuthenticated/BaseLayout";
import { Link, NavLink } from "react-router-dom";
import PropertyCard from "../../../components/PropertyCard";
import { getAllProperties } from "../../../services/properties";
import LoadingSpinner from "../../../components/LoadingSpinner";

const HomePage: React.FC = () => {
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

  //if (loading) return <p>Loading products...</p>;
  //if (error) return <p>Error: {error.message}</p>;

  /* const properties = [
    {
      id: 1,
      status: "RECENT",
      title: "Apartment 1",
      city: "Accra, East Legon",
      avaibility: "AVAILABLE",
      token: "45$",
      imageUrl: "/img/image-1.jpg",
      images: [
        {
          id: 1,
          url: "/img/image-1.jpg",
        },
        {
          id: 2,
          url: "/img/image-2.jpg",
        },
        {
          id: 3,
          url: "/img/image-3.jpg",
        },
      ],
    },
    {
      id: 2,
      status: "RECENT",
      title: "Apartment 2",
      city: "East Legon-Shiashien",
      avaibility: "AVAILABLE",
      token: "55$",
      imageUrl: "/img/image-2.jpg",
    },
    {
      id: 3,
      status: "RECENT",
      title: "Apartment 3",
      city: "East Legon-Shiashien",
      avaibility: "AVAILABLE",
      token: "105$",
      imageUrl: "/img/image-3.jpg",
    },
    {
      id: 4,
      status: "RECENT",
      title: "Apartment 4",
      city: "Accra, East Legon",
      avaibility: "CLOSE",
      token: "125$",
      imageUrl: "/img/image-4.jpg",
    },
  ]; */

  return (
    <BaseLayout>
      <div className="home">
        <div className="home-banner">
          <img src="/img/building-2.jpg" alt="gidify" />
          <div className="home-banner-text">
            <h1>Gidify A Fractional Real Estate Investment Platform</h1>
            <p>
              Gidify is a platform allowing fractional ownership of real estate
              properties where properties (luxirious apartments) at prime
              locations will be listed and registered(verified) users will pay a
              fee to co-own a property and be allocated shares representing
              their ownership.
            </p>
            <Link className="btn-secondary" to={{ pathname: "/marketplace" }}>
              <span>Explore the market place</span>
            </Link>
          </div>
        </div>
        <div className="home-about">
          <div className="home-about-inner">
            <div className="home-about-inner-left">
              <img src="/img/building-3.jpg" alt="about us" />
            </div>
            <div className="home-about-inner-right">
              <p className="title">About us</p>
              <h2>What We Do</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
                illum aliquid facere ea harum unde aliquam officiis molestiae
                eligendi asperiores, iste vitae minus. Voluptates, dolorum
              </p>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Placeat vitae nisi pariatur perferendis officia, magni totam
                voluptate reprehenderit animi, impedit nihil quis id eum commodi
                soluta, unde asperiores optio. Numquam.
              </p>
              <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Placeat vitae nisi pariatur perferendis officia, magni totam
              </p>
              <Link className="btn-primary" to={{ pathname: "/" }}>
                <span>Get in touch</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="home-choose">
          <div className="home-choose-inner">
            <p className="title">Start project with us</p>
            <h2>Why choose us</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Culpa
              est, atque doloremque nisi omnis asperiores quaerat ipsum non
              molestias, aut quasi natus commodi quis quod saepe aperiam. Qui,
              accusamus maiores.
            </p>
            <div className="choose-items">
              <div className="item-wrapper">
                <div className="item">
                  <div className="item-icon">
                    <img
                      src="/img/graph-down.svg"
                      alt="Skip the down payment"
                    />
                  </div>
                  <div className="item-title">
                    <h3>Skip the down payment</h3>
                  </div>
                  <div className="item-description">
                    <p>Acquire fractional ownership of rental properties.</p>
                  </div>
                </div>
                <div className="item">
                  <div className="item-icon">
                    <img
                      src="/img/earn-money.svg"
                      alt="Earn rent today, appreciation tomorrow"
                    />
                  </div>
                  <div className="item-title">
                    <h3>Today's rent can be paid tomorrow's appreciation.</h3>
                  </div>
                  <div className="item-description">
                    <p>
                      Get daily rent payouts (not monthly or quarterly) and
                      collect property appreciation when you cash out.
                    </p>
                  </div>
                </div>
              </div>
              <div className="item-wrapper image">
                <img src="/img/building-4.jpg" alt="" />
              </div>
              <div className="item-wrapper">
                <div className="item">
                  <div className="item-icon">
                    <img src="/img/landlord.svg" alt="Become a landlord" />
                  </div>
                  <div className="item-title">
                    <h3>
                      Invest in multiple properties without the hassle of a
                      landlord.
                    </h3>
                  </div>
                  <div className="item-description">
                    <p>
                      Diversify your portfolio without multiplying your
                      workload. Vote on key property decisions, and professional
                      property managers handle the rest
                    </p>
                  </div>
                </div>
                <div className="item">
                  <div className="item-icon">
                    <img
                      src="/img/investment.svg"
                      alt="Keep full control of your investments"
                    />
                  </div>
                  <div className="item-title">
                    <h3>Maintain complete oversight of your investments</h3>
                  </div>
                  <div className="item-description">
                    <p>
                      Forget expensive brokers and lock-in periods. Easily
                      reinvest your rental income for the long term, or list
                      your holdings for sale whenever you like.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="home-latest">
          <div className="home-latest-inner">
            <p className="title">Discover</p>
            <h2>Latest properties</h2>
            <div className="lists">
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
            <div className="all-properties">
              <NavLink to="/marketplace" className="btn-primary">
                <span>All properties</span>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

export default HomePage;
