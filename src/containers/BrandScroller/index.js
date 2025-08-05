import React from "react";

const brands = [
  { name: "Buddha Brands", logo: "https://www.digitalsilk.com/wp-content/uploads/2024/01/buddha.svg" },
  { name: "Paul Stuart", logo: "https://www.digitalsilk.com/wp-content/uploads/2024/01/paul-stuart.png.webp" },
  { name: "Spar & Bernstein", logo: "https://www.digitalsilk.com/wp-content/uploads/2024/01/rollink.svg" },
  { name: "Babies R Us", logo: "https://www.digitalsilk.com/wp-content/uploads/2025/04/best_buy_logo-cropped.svg" },
  { name: "Rollink", logo: "https://www.digitalsilk.com/wp-content/uploads/2025/04/best_buy_logo-cropped.svg" },
  { name: "Sony", logo: "https://www.digitalsilk.com/wp-content/uploads/2025/04/best_buy_logo-cropped.svg" },
  { name: "Grenco Science", logo: "https://www.digitalsilk.com/wp-content/uploads/2024/01/Sony-1.png.webp" },
  { name: "Enchant Christmas", logo: "https://www.digitalsilk.com/wp-content/uploads/2024/01/grenco.png.webp" },
  { name: "Xerox", logo: "https://www.digitalsilk.com/wp-content/uploads/2024/12/logo.png.webp" }
];

const BrandScroller = () => {
  return (
    <div className="bg-dark text-light py-5 overflow-hidden">
      <div className="container text-center mb-5">
        <h6 className="text-uppercase text-primary">Our Clients</h6>
        <h2 className="fw-bold">A Trusted Digital Marketing Partner</h2>
        <p className="text-light">
          We Deliver Digital Marketing Services To Brands Of All Sizes
        </p>
      </div>

      <div className="overflow-hidden">
        {/* Row A - Moves Left */}
        <div className="d-flex animate-left">
          {[...brands, ...brands].map((brand, i) => (
            <div
              className="bg-secondary bg-opacity-10 border border-secondary rounded m-2 p-4 d-flex flex-column align-items-center justify-content-center"
              style={{ minWidth: "200px" }}
              key={`rowA-${i}`}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="img-fluid mb-2"
                style={{ maxHeight: "40px", objectFit: "contain" }}
              />
              <small className="text-white-50 text-center">{brand.name}</small>
            </div>
          ))}
        </div>

        {/* Row B - Moves Right */}
        <div className="d-flex animate-right mt-4">
          {[...brands, ...brands].map((brand, i) => (
            <div
              className="bg-secondary bg-opacity-10 border border-secondary rounded m-2 p-4 d-flex flex-column align-items-center justify-content-center"
              style={{ minWidth: "200px" }}
              key={`rowB-${i}`}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="img-fluid mb-2"
                style={{ maxHeight: "40px", objectFit: "contain" }}
              />
              <small className="text-white-50 text-center">{brand.name}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrandScroller;
