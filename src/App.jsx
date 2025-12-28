import { useEffect, useState } from "react"
import TopOfferBar from "./components/TopOfferBar"
import Navbar from "./components/Navbar"
import CategoryNav from "./components/CategoryNav"
import Hero from "./components/Hero"
import FeatureCards from "./components/FeatureCards"
import ProductsGrid from "./components/ProductsGrid"
import { supabase } from "./supabaseClient"
import SkeletonGrid from "./components/SkeletonGrid"


function App() {
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState("all")
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("");
  

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)

      let query = supabase.from("products").select("*")

      if (category !== "all") {
        query = query.eq("category", category)
      }

      const { data, error } = await query

      if (error) {
        console.error(error)
      } else {
        setProducts(data)
      }

      setLoading(false)
    }

    fetchProducts()
  },
    [category])
const filteredProducts = products.filter(product =>
  product.name.toLowerCase().includes(searchTerm.toLowerCase())
);

  return (
    <>
      <TopOfferBar />
      <Navbar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>
      <CategoryNav setCategory={setCategory} activeCategory={category} />
      <Hero />
      <FeatureCards />

      {loading ? (
  <SkeletonGrid />
) : filteredProducts.length === 0 ? (
  <p style={{ padding: "40px", textAlign: "center" }}>
    No products found.
  </p>
) : (
  <ProductsGrid products={filteredProducts} />
)}


    </>
  )
}

export default App
