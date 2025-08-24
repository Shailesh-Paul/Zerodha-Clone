import React from 'react'

function Hero() {
    return (  
       <div className='container p-4 mb-5 '>
        <div className='row text-center'>
            <img src='/Assets/homeHero.png' alt='HeroImage' className='mb-5 '></img>

            <h1 className='mt-5 '>Invest in everything </h1>
            <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>

            <button style={{width:"20%" , margin:"0 auto" }} className='p-2 btn btn-primary fs-5'> Sign up for free</button>

            </div>
        </div>

      
    );
}

export default Hero;