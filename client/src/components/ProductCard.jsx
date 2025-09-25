
// components/ProductCard.jsx
import React, { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";

const ProductCard = ({
  image,
  title,
  price,
  colors = ["red", "blue", "green"],       // tableau de couleurs disponibles, ex : ["red", "blue", "green"]
  onAddToCart
}) => {
  const [selectedColor, setSelectedColor] = useState(colors[0] || "");
  const [quantity, setQuantity] = useState(1);

  const handleColorClick = (color) => {
    setSelectedColor(color);
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 1) {
      setQuantity(value);
    }
  };

  const addToCart = () => {
    onAddToCart({
      title,
      price,
      image,
      color: selectedColor,
      quantity
    });
  };

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition duration-300">
      <img
        src={image}
        alt={title}
        className="w-full h-56 object-cover transform transition duration-300 hover:scale-109"
      />

      <div className="p-2">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-blue-600 font-bold text-xl mt-0">{price} FCFA</p>

        
        {colors.length > 0 && (
          <div className="mt-1">
            <span className="mr-0 font-medium">Couleur :</span>
            <div className="flex gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => handleColorClick(color)}
                  className={`
                    w-3 h-3 rounded-full border-2 
                    ${selectedColor === color ? "border-gray-900" : "border-gray-300"}
                  `}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        )}

       
        <div className="mt-1 flex items-center">
          <span className="mr-0 font-medium">Quantité :</span>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={handleQuantityChange}
            className="w-16 p-0 border rounded"
          />
        </div>

        <button
          onClick={addToCart}
          className="mt-1 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-1 rounded-lg transition duration-300"
        >
          <FaShoppingCart /> Ajouter au panier
        </button>
      </div>
    </div>
  );
};

export default ProductCard;




/*// components/ProductCard.jsx
import React, { useState, useEffect } from "react";
import { FaShoppingCart } from "react-icons/fa";

const ProductCard = ({
  image,
  title,
  price,
  colors = ["red", "blue", "green"],      // liste de couleurs possibles
  selectedColor,    // couleur sélectionnée
  onColorChange,    // callback pour quand couleur change
  quantity = 1,     // quantité initiale
  onQuantityChange, // callback pour quand quantité change
  onAddToCart
}) => {
  const [localColor, setLocalColor] = useState(selectedColor);
  const [localQty, setLocalQty] = useState(quantity);

  useEffect(() => {
    setLocalColor(selectedColor);
  }, [selectedColor]);

  const handleColorClick = (color) => {
    setLocalColor(color);
    if (onColorChange) onColorChange(color);
  };

  const handleQtyChange = (e) => {
    const v = parseInt(e.target.value, 10);
    if (!isNaN(v) && v >= 1) {
      setLocalQty(v);
      if (onQuantityChange) onQuantityChange(v);
    }
  };

  return (
    <div
      className="shadow-md rounded-lg overflow-hidden hover:shadow-lg transition duration-300"
      style={{
        backgroundColor: localColor || "#ffffffff"
      }}
    >
      <div className="w-full h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform transition duration-300 hover:scale-105"
        />
      </div>

      <div className="p-2 flex flex-col">
        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
        <p className="text-blue-600 font-bold text-sm mt-2">{price} FCFA</p>

        {colors.length > 0 && (
          <div className="mt-3">
            <span className="mr-2 font-medium">Couleur :</span>
            <div className="flex gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => handleColorClick(color)}
                  className={`w-3 h-3 rounded-full border-2 ${
                    localColor === color ? "border-gray-900" : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-2 flex items-center">
          <span className="mr-1 font-medium">Quantité:</span>
          <input
            type="number"
            min="1"
            value={localQty}
            onChange={handleQtyChange}
            className="w-16 p-1 border rounded"
          />
        </div>

        <button
          onClick={() => onAddToCart({ color: localColor, quantity: localQty })}
          className="mt-2 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-300"
        >
          <FaShoppingCart /> Ajouter au panier
        </button>
      </div>
    </div>
  );
};

export default ProductCard;*/
