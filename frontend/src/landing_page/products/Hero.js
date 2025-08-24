import React from 'react';

function Hero() {
    return (
      <div className="container text-center mt-5 border-bottom ">
        <h1 className="fw-light">Technology</h1>
        <p className='text-muted mt-4'> Sleek, modern and intutive trading platform</p>
        <p className='text-muted mt-3 mb-3'>
          Check out our{" "}
          <a href="" style={{textDecoration:"none"}}>
            investment offerings{" "}
            <i class="fa fa-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    );
}

export default Hero;