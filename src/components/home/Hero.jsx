

export default function Hero (){
    return (
        <section className="hero__container">
            <HeroText />
            <HeroImage />
        </section>
    )
}


function HeroText(){
    return (
        <div className="hero__text">
            <h1>
                Keira Royal Touch
                Creating Beauty
            </h1>

            <p>
                Our Nail Salon brings unique and custom nail designs
                to all customers of Lagos Area, We are a team of Nails
                artist specializing on complete nail care.
            </p>

            <button>
                Read More
            </button>
        </div>
    )
}

function HeroImage(){
    return (
        <div className="hero__image">
            <div>
                <img src="/images/slide-hero/slide-img-3-paints.png" alt="" />
            </div>
        </div>
    )
}

