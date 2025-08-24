import React from 'react';


function Hero() {
    return (
      <>
        <div className="container-fluid mt-5" id='supportHero'>
          <div className="row ">
            <div className="col-6 p-4 px-5">
              <h3 className=''>Support Portals</h3>
            </div>
            <div className='col-2'></div>
            <div className="col-4 mt-3">
              <a href="" className="fs-4">
                Track Tickets
              </a>
            </div>

            <div className="row">
              <div className="col-6 p-3 px-5 fs-3">
                <h2>
                  Search for an answer or browse help topics to create a ticket
                </h2>
                <input id='inputHero' placeholder='Eg: how do i activate F&O , why is my order getting rejected'></input><br></br>

                <a href="" >Track Account oprning</a>
                <a href="" className='p-2'>Track segemnet activation </a>
                <a href="" className='p-2'>intraday margins</a>
                <a href="" className='p-2'>kite user manual</a>
              </div>
              <div className='col-2'></div>

              <div className="col-4 mt-4">
                <h2>Featured</h2>
                <ol>
                    <li>Current Takeovers </li>
                    <li>Latest intraday leverages</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </>
    );
}

export default Hero;