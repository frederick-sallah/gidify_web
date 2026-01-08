import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const LoginCarousel = () => {
  var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 20000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const items = [
    {
      id: 1,
      title: "Skip the down payment",
      description: "Acquire fractional ownership of rental properties.",
    },
    {
      id: 2,
      title: "Today's rent can be paid tomorrow's appreciation.",
      description:
        "Get daily rent payouts (not monthly or quarterly) and collect property appreciation when you cash out.",
    },
    {
      id: 3,
      title: "Invest in multiple properties without the hassle of a landlord.",
      description:
        "Diversify your portfolio without multiplying your workload. Vote on key property decisions, and professional property managers handle the rest",
    },
  ];

  return (
    <div className="login-carousel">
      <img src="/img/image-2.jpg" alt="building" />
      <div className="logo">
        <img src="/img/logo.svg" alt="logo" />
      </div>
      <Slider {...settings}>
        {items &&
          items.map((item: any) => (
            <div key={item?.id} className="login-carousel-item">
              <h3>{item?.title}</h3>
              <p>{item?.description}</p>
            </div>
          ))}
      </Slider>
    </div>
  );
};

export default LoginCarousel;
