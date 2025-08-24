import React from 'react'

function OpenAccount() {
    return (
      <div className="container p-4 mb-5 ">
        <div className="row text-center">
          
          <h1 className="mt-5 ">Open a Zerodha Account </h1>
          <p className='p-3'>
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
          </p>

          <button
            style={{ width: "20%", margin: "0 auto" }}
            className="p-2 btn btn-primary fs-5"
          >
            {" "}
            Sign up Now
          </button>
        </div>
      </div>
    );
}

export default OpenAccount;