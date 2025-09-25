
// pages/Categories.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Erreur lors du chargement des catégories");
        }
        return res.json();
      })
      .then((data) => {
        setCategories(data);
        setFilteredCategories(data); // copie initiale pour filtrage
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Filtrage des catégories selon le texte recherché
  useEffect(() => {
    if (search.trim() === "") {
      setFilteredCategories(categories);
    } else {
      setFilteredCategories(
        categories.filter((cat) =>
          cat.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search, categories]);

  if (loading) {
    return <p className="text-center">Chargement des catégories...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Catégories</h1>

    
      <div className="mb-6">
        <input
          type="text"
          placeholder="Rechercher une catégorie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

    
      {filteredCategories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <Link
              key={category._id}
              to={`/produits/${category.slug}`}
              className="bg-white shadow-md rounded-lg p-6 flex items-center justify-center text-xl font-semibold text-gray-800 hover:shadow-lg hover:text-blue-600 transition duration-300"
            >
              {category.name}
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">Aucune catégorie trouvée.</p>
      )}
    </div>
  );
};

export default Categories;



/*import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Categories = () => {
  // Catégories simulées
  const categories = [
    { id: 1, name: "Montres", slug: "montres" },
    { id: 2, name: "Parfums", slug: "parfums" },
    { id: 3, name: "Chaussures", slug: "chaussures" },
  ];

  const [search, setSearch] = useState("");
  const [filteredCategories, setFilteredCategories] = useState(categories);

  // Filtrage en fonction de la recherche
  useEffect(() => {
    if (search.trim() === "") {
      setFilteredCategories(categories);
    } else {
      setFilteredCategories(
        categories.filter((cat) =>
          cat.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Catégories</h1>

     
      <div className="mb-6">
        <input
          type="text"
          placeholder="Rechercher une catégorie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <Link
            key={category.id}
            to={`/produits/${category.slug}`}
            className="bg-white shadow-md rounded-lg p-6 flex items-center justify-center text-xl font-semibold text-gray-800 hover:shadow-lg hover:text-blue-600 transition duration-300"
          >
            {category.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;*/



