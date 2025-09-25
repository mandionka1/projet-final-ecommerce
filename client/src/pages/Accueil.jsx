// pages/Accueil.jsx
import React from "react";
import ProductCard from "../components/ProductCard";
import montre3 from "../assets/montre3.jpg";

const Accueil = () => {
  //const products = [
    //{ id: 1, image: "/images/montre.jpg", title: "Montre Rolex", price: 250 },
    //{ id: 2, image: "/images/parfum.jpg", title: "Parfum Dior", price: 120 },
//  ];

  return (
     <section id="home" className="bg-amber-50 scroll-mt-20 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-10">
        <div className="text-center lg:text-left max-w-xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-amber-950 leading-tight mb-4">
            Discover The Best Deals on Top Products
          </h1>
          <p className="text-gray-700 text-base sm:text-lg mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima a saepe fugit placeat.
          </p>
          <div className="flex justify-center lg:justify-start gap-4">
            <a
              href="/products"
              className="px-6 py-3 bg-pink-900 text-white text-sm font-semibold rounded-lg shadow hover:bg-pink-600 transition"
            >
              Shop Now
            </a>
            <a
              href="/offers"
              className="px-6 py-3 border border-pink-500 text-pink-600 text-sm font-semibold rounded-lg hover:bg-pink-200 transition"
            >
              View Offers
            </a>
          </div>
        </div>
        <div className="w-full lg:w-1/2 flex justify-center">
          <img src={montre3} alt="Hero image" />
        </div>
      </div>
    </section>
   
  );
};

export default Accueil;



/* <div className="container mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          image={p.image}
          title={p.title}
          price={p.price}
          onAddToCart={() => console.log("Ajout au panier :", p)}
        />
      ))}
    </div>*/
