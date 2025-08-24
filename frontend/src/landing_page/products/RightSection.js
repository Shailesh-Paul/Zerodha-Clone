import React from "react";

function RightSection({
  productName,
  productDescription,
  learnMore,
  imageURL,
}) {
  return (
    <div className="container mt-5">
      <div className="row ">
        <div className="col-6 mt-5 p-5">
          <h1 className="mt-5">{productName}</h1>
          <p className="p-2">{productDescription}</p>
          <div>
            <a
              href={learnMore}
              style={{ textDecoration: "none"}}
            >
              learnMore <i class="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="col-1"> </div>

        <div className="col-5">
          <img src={imageURL}></img>
        </div>
      </div>
    </div>
  );
}

export default RightSection;
