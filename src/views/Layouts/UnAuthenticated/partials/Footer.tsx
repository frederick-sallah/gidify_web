import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="app-footer">
      <div className="footer-app">
        <div className="footer-app-left">
          <h3>Try our Real Estate Investment Platform</h3>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni
            ullam earum unde, officia atque totam velit tenetur iusto cumque
            debitis incidunt nisi. Officiis dolores autem ducimus dolorem error
            ipsam soluta.
          </p>
          <div className="links">
            <Link to={{ pathname: "/" }}>
              <img src="/img/app-store.svg" alt="app-store" />
            </Link>
            <Link to={{ pathname: "/" }}>
              <img src="/img/google-play.svg" alt="google-play" />
            </Link>
          </div>
        </div>
        <div className="footer-app-right">
          {/* <img src="/img/iphone.svg" alt="phone" /> */}
        </div>
      </div>
      <div className="footer-content">
        <div className="item">
          <div className="logo">
            <img src="/img/logo-blue.svg" alt="logo" />
          </div>
          <div className="social-media">
            <ul>
              <li>
                <a href="#">
                  <img src="/img/facebook-f.svg" alt="facebook" />
                </a>
              </li>
              <li>
                <a href="#">
                  <img src="/img/instagram.svg" alt="instagram" />
                </a>
              </li>
              <li>
                <a href="#">
                  <img src="/img/linkedin-in.svg" alt="linkedin" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="item">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="#">About us</a>
            </li>
            <li>
              <a href="">Services</a>
            </li>
            <li>
              <a href="">Marketplace</a>
            </li>
            <li>
              <a href="">Contact us</a>
            </li>
          </ul>
        </div>
        <div className="item">
          <div className="form">
            <h4>Subscribe</h4>
            <p>Join our community to receive updates</p>
            <div className="form-group">
              <input type="text" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-disclaimer">
        <p>
          © 2026. Gidify A Fractional Real Estate Investment Platform. All the
          information on this website is published in good faith and for general
          information purpose only. Website Name does not make any warranties
          about the completeness, reliability and accuracy of this information.
          Any action you take upon the information you find on this website
          (Website.com), is strictly at your own risk. will not be liable for
          any losses and/or damages in connection with the use of our website.
        </p>
      </div>
      <div className="footer-copyright">
        <ul>
          <li>
            <a href="#">Privacy Policy</a>
          </li>
          <li>
            <a href="">Terms of Service</a>
          </li>
          <li>
            <a href="">Cookie Policy</a>
          </li>
        </ul>
        <p>&copy; Copyright Gidify 2025</p>
      </div>
    </footer>
  );
};

export default Footer;
