/*// pages/Produits.jsx
import React, { useContext } from "react";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

// Exemple de produits (à remplacer par API plus tard)
const productsData = [
  { id: 1, image: "/images/montre2.jpg", title: "Montre Rolex", Description:"Une montre Rolex est une montre de luxe fabriquée par la maison suisse Rolex",  colors: ["red", "blue", "green"], price: 70000 },
  { id: 2, image: "/images/carrera.jpg", title: "TAG Heuer Carrera", Description:"La TAG Heuer Carrera est une collection emblématique de montres de prestige...", price: 65000 },
  { id: 3, image: "/images/fossil.jpg", title: "Fossil", Description:"Nos montres en cuir pour homme et nos montres en acier inoxydable font également partie de nos meilleures ventes.", price: 63500 },
  { id: 4, image: "/images/montre_luxe.jpg", title: "Versatile Haus", Description:"La montre Calypso K5560-2 est strictement réservée à la gent masculine.", price: 11450 },
  { id: 5, image: "/images/bol.jpg", title: "Montre Femme:Bol", Description:"Montre Femme Time Force TF4186L11", price: 16300 },
  { id: 6, image: "/images/free smartwatch.jpg", title: "Free Smartwatch", Description:"une montre connectée Bluetooth 5.0 au format rectangulaire dotée d'un écran Amoled de 1,64", price: 66810 },
  { id: 7, image: "/images/joalia.jpeg", title: "Montre Femme:Joalia", Description:"La Montre Joalia se compose d'un cadran de forme ovale blanc", price: 17700 },
  { id: 8, image: "/images/pntree.png", title: "Montre Femme:Pngtree", Description:" Les descriptions incluent des montres en or, des montres de luxe", price: 15090 },
  { id: 9, image: "/images/jordan.jpg", title: "Nike Air Max", Description:"La Nike Air Max est un modèle de basket créée pour Nike", price: 85150 },
  { id: 10, image: "/images/nike air force.jpeg", title: "Nike Air Force", Description:"Une grande performance sportive commence par la semelle extérieure.", price: 62225 },
  { id: 11, image: "/images/langlauf schuhbedarf.jpeg", title: "Langlauf Schuhbedarf", Description:"Arbres de chaussures en bois en hêtre de source durable allemand! FSC 100%.", price: 45850 },
  { id: 12, image: "/images/tress classet.jpeg", title: "Tress Classe", Description:" leurs semelles extérieures sont solides, et résistent aux frottements jour après jour.", price: 51900 },
  { id: 13, image: "/images/art bottines.jpeg", title: "Art Bottines Alfama", Description:" Alfama présente des chaussures et bottines à talon moyen parfaites", price: 64845 },
  { id: 14, image: "/images/bagatelles.jpeg", title: "Bagatelles Sandales Plates", Description:"Ces sandales en cuir se distinguent par leur design élégant et leur confort naturel.", price: 26193 },
  { id: 15, image: "/images/chaussures-femme.jpg", title: "XXKK Chaussures Femme", Description:"Baskets de sport décontractées et respirantes pour femmes avec une résistance efficace au glissement.", price: 32095 },
  { id: 16, image: "/images/ruddogt.jpeg", title: "Ruddog Sandales", Description:"La chaussure est faite de cuir nubuck de haute qualit", price: 45817 },
  { id: 17, image: "/images/chanel.jpg", title: "Parfum Chanel", Description:"Un parfum fusant et fruité, composé de notes franches de mandarine soulignées par un accord de muguet éclatant.", price: 54890 },
  { id: 18, image: "/images/parfum.jpg", title: "Parfum Dior", Description:"Miss Dior Parfum se pare d'un nœud poignard tissé à partir de fils Lurex", price: 55675 },
  { id: 19, image: "/images/montblanc.jpg", title: "Ultra Blue-Eau de parfum", Description:"Explorer Ultra Blue de Montblanc est un parfum aromatique d'agrumes pour homme.", price: 42500 },
  { id: 20, image: "/images/hero.jpg", title: "Parfum Royalty", Description:"Royalty est une fragrance qui incarne l'essence même du raffinement et de la féminité.", price: 45000 },
  { id: 21, image: "/images/bottle.jpg", title: "Parfum Lolame", Description:"Un parfum est une odeur ou plus souvent une composition odorante plus ou moins persistante", price: 14600 },
  { id: 22, image: "/images/dissey.png", title: "L'eau Dissey Pure Petale", Description:"L'Eau d'Issey Pure de Issey Miyake est un parfum Floral Aquatique pour femme", price: 22500 },
  { id: 23, image: "/images/jean paul.png", title: "Classique Eau de Parfum", Description:"Classique Eau de Parfum Airlines de Jean Paul Gaultier est un parfum Orientale Floral pour femme.", price: 55000 },
  { id: 24, image: "/images/kalistal.jpg", title: "Kalista Parfum", Description:"Kalista est la référence en matière de parfums", price: 33400 },
  { id: 25, image: "/images/fold 4.png", title: "Samsung Galaxy Fold 4", Description:"Le Samsung Galaxy Z Fold4 est un smartphone pliant doté de deux écrans 7,6 pouces et 6,2 pouces..", price: 300000 },
  { id: 26, image: "/images/tecno.jpg", title: "Tecno Spark", Description:"Le SPARK est un smartphone moderne avec un écran FHD+", price: 60000 },
  { id: 27, image: "/images/A14.jpeg", title: "Samsung Galaxy A14", Description:"Le Galaxy A14 combine un processeur octa-core avec une connectivité 4G", price: 155000 },
  { id: 28, image: "/images/galaxy A 12.jpg", title: "Samsung Galaxy A12", Description:"Le Galaxy A12 combine un processeur Octo-Core avec une mémoire vive de 4 Go pour des performances rapides et efficaces.", price: 91500 },
  { id: 29, image: "/images/camon 18.jpg", title: "Tecno Camon 18", Description:"Le CAMON 18 Premier utilise un objectif périscope de 5X et le moteur d'algorithme Galileo de Transsion", price: 120000 },
  { id: 30, image: "/images/iphone 16.jpg", title: "iphone 16 Pro Max", Description:"l'iPhone 16 Pro Max offre des performances exceptionnelles en graphisme et en traitement intensif.", price: 820000 },
  { id: 31, image: "/images/redmi.jpg", title: "Xiaoni Redmi Notre 14", Description:"Le Redmi Note 14 5G est équipé d'un grand écran OLED amélioré de 6,67 pouces", price: 100000 },
  { id: 32, image: "/images/moto-e40.png", title: "Motorola e40", Description:"Le Motorola Moto E40 est un bon portable Android avec processeur de 1.8GHz Octa-core", price: 140000 },
  { id: 33, image: "/images/air gamoch.jpeg", title: "Airpod Gamoch", Description:" Ces écouteurs offrent un design ergonomique pour un confort optimal.", price: 19900 },
  { id: 34, image: "/images/apple .jpeg", title: "Apple Airprod Pro", Description:"Les AirPods Pro sont des écouteurs intra-auriculaires sans fil Bluetooth conçus par Apple", price: 30335 },
  { id: 35, image: "/images/crochet.jpeg", title: "Crochet Auriculaire", Description:"désigne des écouteurs ou oreillettes sans fil dotés d'un crochet qui se place sur l'oreille", price: 21300 },
  { id: 36, image: "/images/airpod-cash.jpg", title: "Airpods Max", Description:"Les AirPods Max sont des casques audio à arceau au design circum-aural Bluetooth sans fil", price: 45000 },
  { id: 37, image: "/images/pro 2.jpeg", title: "Airprod Pro 2", Description:"Les AirPods Pro 2 sont des écouteurs sans fil intra-auriculaires", price: 13800 },
  { id: 38, image: "/images/Pro-6-.jpg", title: "Airpods Pro 6", Description:"Basses supplémentaires hautes performances et effet sonore de qualité compatible avec les iPhones, les téléphones Android…", price: 10000 },
  { id: 39, image: "/images/run mag.jpg", title: "Run Mag Sans-Fil Wireless", Descrition:"MAG WIRELESS CHARGER est la base de rechargement sans fil conçue pour les iPhone...", price: 14000 },
  { id: 40, image: "/images/bleutooth.jpg", title: "Bluetooth", Description:"Le Bluetooth est une technologie sans fil qui utilise les ondes radio UFH...", price: 9000 },
  { id: 41, image: "/images/ordinateur asus.jpg", title: "Asus Vivo Book", Description:"Les ordinateurs Asus Vivobook sont une gamme de PC portables polyvalents...", price: 290000 },
  { id: 42, image: "/images/macbook.jpeg", title: "MacBook Air", Description:"ordinateur portable ultra-léger et performant, conçu pour la portabilité", price: 400000 },
  { id: 43, image: "/images/dell pro.jpg", title: "Dell Pro 16 pc16250-16 SSD", Description:"DELL Pro 16 PC16250 Intel Core Ultra 7 255U Ordinateur portable", price: 525000 },
  { id: 44, image: "/images/dell.jpg", title: "Dell Latitude 5530", Description:"DELL LATITUDE 5530 CORE I7 3éme Genration.16go.SSD256 Go.15.6 Pouces", price: 285000 },
  { id: 45, image: "/images/elite X2 G4.jpg", title: "Elite X2 G4", Description:"Doté d'une sécurité renforcée, le HP Elite x2 délivre toutes les performances et la polyvalence", price: 200000 },
  { id: 46, image: "/images/hp elitebook.png", title: "HP Elite Book", Description:"Elitebook HP 850 G8 15,6''- Core i5, 16 Go de Ram et disque SSD de 512 Go", price: 250000 },
  { id: 47, image: "/images/acer.png", title: "Acer Nitro", Description:"Les ordinateurs Acer Nitro sont des portables gaming conçus pour des performances élevées", price: 500000 },
  { id: 48, image: "/images/Lenovo.jpg", title: "Lenovo Ideapad G5045", Description :"C'est un portable disposant d'un plasturgie plastique simple et sobre.", price: 175000 },
];

const Produits = () => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Tous les produits</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {productsData.map((product) => (

    
          <ProductCard
            key={product.id}
            image={product.image}
            title={product.title}
            price={product.price}
            onAddToCart={() => addToCart(product)}
          />
        ))}
      </div>
    </div>
  );
};

export default Produits;*/





// pages/Produits.jsx
import React, { useContext, useState } from "react";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

const productsData = [
  {
    id: 1, image: "/images/montre2.jpg", title: "Montre Rolex",
    description: "Une montre Rolex est une montre de luxe fabriquée par la maison suisse Rolex",
    colors: [""], price: 70000, category: "Montres" },
    {
    id: 2, image: "/images/carrera.jpg", title: "TAG Heuer Carrera",
    description: "La TAG Heuer Carrera est une collection emblématique de montres de prestige...",
    colors: [""], price: 65000, category: "Montres" },
    {
    id: 3, image: "/images/fossil.jpg", title: "Fossil",
    description: "Une montre Rolex est une montre de luxe fabriquée par la maison suisse Rolex",
    colors: [""], price: 63500, category: "Montres" },
  { id: 4, image: "/images/montre_luxe.jpg", title: "Versatile Haus", Description:"La montre Calypso K5560-2 est strictement réservée à la gent masculine.", colors: [""], price: 11450, category: "Montres" },
  { id: 5, image: "/images/bol.jpg", title: "Montre Femme:Bol", Description:"Montre Femme Time Force TF4186L11", colors: [""], price: 16300, category: "Montres" },
  { id: 6, image: "/images/free smartwatch.jpg", title: "Free Smartwatch", Description:"une montre connectée Bluetooth 5.0 au format rectangulaire dotée d'un écran Amoled de 1,64", colors: [""], price: 66810, category: "Montres" },
  { id: 7, image: "/images/joalia.jpeg", title: "Montre Femme:Joalia", Description:"La Montre Joalia se compose d'un cadran de forme ovale blanc", colors: [""], price: 17700, category: "Montres" },
  { id: 8, image: "/images/pntree.png", title: "Montre Femme:Pngtree", Description:" Les descriptions incluent des montres en or, des montres de luxe", colors: [""], price: 15090, category: "Montres" },
  { id: 9, image: "/images/jordan.jpg", title: "Nike Air Max", Description:"La Nike Air Max est un modèle de basket créée pour Nike", price: 85150, category: "Chaussures"},
  { id: 10, image: "/images/nike air force.jpeg", title: "Nike Air Force", Description:"Une grande performance sportive commence par la semelle extérieure.", price: 62225, category: "Chaussures" },
  { id: 11, image: "/images/langlauf schuhbedarf.jpeg", title: "Langlauf Schuhbedarf", Description:"Arbres de chaussures en bois en hêtre de source durable allemand! FSC 100%.", price: 45850, category: "Chaussures" },
  { id: 12, image: "/images/tress classet.jpeg", title: "Tress Classe", Description:" leurs semelles extérieures sont solides, et résistent aux frottements jour après jour.", price: 51900, category: "Chaussures" },
  { id: 13, image: "/images/art bottines.jpeg", title: "Art Bottines Alfama", Description:" Alfama présente des chaussures et bottines à talon moyen parfaites", price: 64845, category: "Chaussures" },
  { id: 14, image: "/images/bagatelles.jpeg", title: "Bagatelles Sandales Plates", Description:"Ces sandales en cuir se distinguent par leur design élégant et leur confort naturel.", price: 26193,category: "Chaussures" },
  { id: 15, image: "/images/chaussures-femme.jpg", title: "XXKK Chaussures Femme", Description:"Baskets de sport décontractées et respirantes pour femmes avec une résistance efficace au glissement.", price: 32095,category: "Chaussures" },
  { id: 16, image: "/images/ruddogt.jpeg", title: "Ruddog Sandales", Description:"La chaussure est faite de cuir nubuck de haute qualit", price: 45817,category: "Chaussures" },
  { id: 17, image: "/images/chanel.jpg", title: "Parfum Chanel", Description:"Un parfum fusant et fruité, composé de notes franches de mandarine soulignées par un accord de muguet éclatant.", price: 54890, category: "Parfums" },
  { id: 18, image: "/images/parfum.jpg", title: "Parfum Dior", Description:"Miss Dior Parfum se pare d'un nœud poignard tissé à partir de fils Lurex", price: 55675, category: "Parfums" },
  { id: 19, image: "/images/montblanc.jpg", title: "Ultra Blue-Eau de parfum", Description:"Explorer Ultra Blue de Montblanc est un parfum aromatique d'agrumes pour homme.", price: 42500, category: "Parfums" },
  { id: 20, image: "/images/hero.jpg", title: "Parfum Royalty", Description:"Royalty est une fragrance qui incarne l'essence même du raffinement et de la féminité.", price: 45000, category: "Parfums" },
  { id: 21, image: "/images/bottle.jpg", title: "Parfum Lolame", Description:"Un parfum est une odeur ou plus souvent une composition odorante plus ou moins persistante", price: 14600, category: "Parfums" },
  { id: 22, image: "/images/dissey.png", title: "L'eau Dissey Pure Petale", Description:"L'Eau d'Issey Pure de Issey Miyake est un parfum Floral Aquatique pour femme", price: 22500, category: "Parfums" },
  { id: 23, image: "/images/jean paul.png", title: "Classique Eau de Parfum", Description:"Classique Eau de Parfum Airlines de Jean Paul Gaultier est un parfum Orientale Floral pour femme.", price: 55000, category: "Parfums" },
  { id: 24, image: "/images/kalistal.jpg", title: "Kalista Parfum", Description:"Kalista est la référence en matière de parfums", price: 33400, category: "Parfums" },
  { id: 25, image: "/images/fold 4.png", title: "Samsung Galaxy Fold 4", Description:"Le Samsung Galaxy Z Fold4 est un smartphone pliant doté de deux écrans 7,6 pouces et 6,2 pouces..", price: 300000, category: "Portables" },
  { id: 26, image: "/images/tecno.jpg", title: "Tecno Spark", Description:"Le SPARK est un smartphone moderne avec un écran FHD+", price: 60000, category: "Portables" },
  { id: 27, image: "/images/A14.jpeg", title: "Samsung Galaxy A14", Description:"Le Galaxy A14 combine un processeur octa-core avec une connectivité 4G", price: 155000, category: "Portables" },
  { id: 28, image: "/images/galaxy A 12.jpg", title: "Samsung Galaxy A12", Description:"Le Galaxy A12 combine un processeur Octo-Core avec une mémoire vive de 4 Go pour des performances rapides et efficaces.", price: 91500,category: "Portables" },
  { id: 29, image: "/images/camon 18.jpg", title: "Tecno Camon 18", Description:"Le CAMON 18 Premier utilise un objectif périscope de 5X et le moteur d'algorithme Galileo de Transsion", price: 120000,category: "Portables" },
  { id: 30, image: "/images/iphone 16.jpg", title: "iphone 16 Pro Max", Description:"l'iPhone 16 Pro Max offre des performances exceptionnelles en graphisme et en traitement intensif.", price: 820000,category: "Portables" },
  { id: 31, image: "/images/redmi.jpg", title: "Xiaoni Redmi Notre 14", Description:"Le Redmi Note 14 5G est équipé d'un grand écran OLED amélioré de 6,67 pouces", price: 100000, category: "Portables" },
  { id: 32, image: "/images/moto-e40.png", title: "Motorola e40", Description:"Le Motorola Moto E40 est un bon portable Android avec processeur de 1.8GHz Octa-core", price: 140000, category: "Portables" },
  { id: 33, image: "/images/air gamoch.jpeg", title: "Airpod Gamoch", Description:" Ces écouteurs offrent un design ergonomique pour un confort optimal.", price: 19900, category: "Casques" },
  { id: 34, image: "/images/apple .jpeg", title: "Apple Airprod Pro", Description:"Les AirPods Pro sont des écouteurs intra-auriculaires sans fil Bluetooth conçus par Apple", price: 30335, category: "Casques" },
  { id: 35, image: "/images/crochet.jpeg", title: "Crochet Auriculaire", Description:"désigne des écouteurs ou oreillettes sans fil dotés d'un crochet qui se place sur l'oreille", price: 21300, category: "Casques" },
  { id: 36, image: "/images/airpod-cash.jpg", title: "Airpods Max", Description:"Les AirPods Max sont des casques audio à arceau au design circum-aural Bluetooth sans fil", price: 45000, category: "Casques" },
  { id: 37, image: "/images/pro 2.jpeg", title: "Airprod Pro 2", Description:"Les AirPods Pro 2 sont des écouteurs sans fil intra-auriculaires", price: 13800, category: "Casques" },
  { id: 38, image: "/images/Pro-6-.jpg", title: "Airpods Pro 6", Description:"Basses supplémentaires hautes performances et effet sonore de qualité compatible avec les iPhones, les téléphones Android…", price: 10000,category: "Casques" },
  { id: 39, image: "/images/run mag.jpg", title: "Run Mag Sans-Fil Wireless", Descrition:"MAG WIRELESS CHARGER est la base de rechargement sans fil conçue pour les iPhone...", price: 14000, category: "Casques" },
  { id: 40, image: "/images/bleutooth.jpg", title: "Bluetooth", Description:"Le Bluetooth est une technologie sans fil qui utilise les ondes radio UFH...", price: 9000, category: "Casques" },
  { id: 41, image: "/images/ordinateur asus.jpg", title: "Asus Vivo Book", Description:"Les ordinateurs Asus Vivobook sont une gamme de PC portables polyvalents...", price: 290000, category: "Ordinateurs" },
  { id: 42, image: "/images/macbook.jpeg", title: "MacBook Air", Description:"ordinateur portable ultra-léger et performant, conçu pour la portabilité", price: 400000, category: "Ordinateurs" },
  { id: 43, image: "/images/dell pro.jpg", title: "Dell Pro 16 pc16250-16 SSD", Description:"DELL Pro 16 PC16250 Intel Core Ultra 7 255U Ordinateur portable", price: 525000, category: "Ordinateurs" },
  { id: 44, image: "/images/dell.jpg", title: "Dell Latitude 5530", Description:"DELL LATITUDE 5530 CORE I7 3éme Genration.16go.SSD256 Go.15.6 Pouces", price: 285000,category: "Ordinateurs" },
  { id: 45, image: "/images/elite X2 G4.jpg", title: "Elite X2 G4", Description:"Doté d'une sécurité renforcée, le HP Elite x2 délivre toutes les performances et la polyvalence", price: 200000,category: "Ordinateurs" },
  { id: 46, image: "/images/hp elitebook.png", title: "HP Elite Book", Description:"Elitebook HP 850 G8 15,6''- Core i5, 16 Go de Ram et disque SSD de 512 Go", price: 250000, category: "Ordinateurs" },
  { id: 47, image: "/images/acer.png", title: "Acer Nitro", Description:"Les ordinateurs Acer Nitro sont des portables gaming conçus pour des performances élevées", price: 500000, category: "Ordinateurs" },
  { id: 48, image: "/images/Lenovo.jpg", title: "Lenovo Ideapad G5045", Description :"C'est un portable disposant d'un plasturgie plastique simple et sobre.", price: 175000, category: "Ordinateurs" },
    
 
  // ajoute les autres produits avec leur catégorie ici
];

const Produits = () => {
  const { addToCart } = useContext(CartContext);

  // Couleur sélectionnée par produit
  const [selectedColors, setSelectedColors] = useState({});
  // Quantité par produit
  const [selectedQuantities, setSelectedQuantities] = useState({});

  const handleColorChange = (productId, color) => {
    setSelectedColors(prev => ({
      ...prev,
      [productId]: color
    }));
  };

  const handleQuantityChange = (productId, qty) => {
    setSelectedQuantities(prev => ({
      ...prev,
      [productId]: qty
    }));
  };

  // Regrouper produits par category
  const grouped = productsData.reduce((acc, product) => {
    const cat = product.category || "Autres";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(product);
    return acc;
  }, {});

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Tous les produits</h1>

      {Object.keys(grouped).map(categoryName => (
        <div key={categoryName} className="mb-12">
          <h2 className="text-3xl font-semibold text-gray-700 mb-4">{categoryName}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {grouped[categoryName].map(product => {
              const activeColor = selectedColors[product.id] || (product.colors?.[0] || null);
              const activeQty = selectedQuantities[product.id] || 1;
              return (
                <ProductCard
                  key={product.id}
                  image={product.image}
                  title={product.title}
                  price={product.price}
                  colors={product.colors || []}
                  selectedColor={activeColor}
                  quantity={activeQty}
                  onColorChange={(color) => handleColorChange(product.id, color)}
                  onQuantityChange={(qty) => handleQuantityChange(product.id, qty)}
                  onAddToCart={({ color, quantity }) =>
                    addToCart({
                      ...product,
                      color,
                      quantity
                    })
                  }
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Produits;










