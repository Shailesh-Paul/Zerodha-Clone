import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {



  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-2">
          <img src={imageURL}></img>
        </div>

        <div className="col-1"></div>

        <div className="col-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className="p-3 ">
            <a href={tryDemo} style={{ textDecoration: "none", }}>
              tryDemo <i class="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a href={learnMore} style={{ textDecoration: "none" ,marginLeft:"50px"}}>
              learnMore <i class="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
          <div className="row mt-2">
            <div className="col-4">
              <a href={googlePlay}>
                <img src="/Assets/googlePlayBadge.svg"></img>
              </a>
            </div>
            <div className="col-4">
              <a href={appStore}>
                <img src="/Assets/appstoreBadge.svg"></img>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

}

export default LeftSection;
