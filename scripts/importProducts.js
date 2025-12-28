import fetch from "node-fetch"
import { createClient } from "@supabase/supabase-js"

/* 🔹 1. CONNECT TO SUPABASE */
const supabaseUrl = "https://wlugfztmkaipnvyudrrc.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndsdWdmenRta2FpcG52eXVkcnJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY2ODEwODIsImV4cCI6MjA4MjI1NzA4Mn0.e9A2dlv7zz9HY4ksgru375QX4ObVvXkDaJjFwdQzHnM"

const supabase = createClient(supabaseUrl, supabaseAnonKey)

/* 🔹 2. MAP OPEN FOOD FACTS CATEGORIES → YOUR CATEGORIES */
function mapCategory(categories = "") {
  const c = categories.toLowerCase()

  if (c.includes("milk") || c.includes("cheese") || c.includes("yogurt")) {
    return "dairy"
  }
  if (c.includes("fruit") || c.includes("banana") || c.includes("apple")) {
    return "produce"
  }
  if (c.includes("bread") || c.includes("bakery")) {
    return "bakery"
  }
  return "grocery"
}

/* 🔹 3. FETCH DATA + INSERT INTO DB */
async function importProducts() {
  console.log("🔄 Fetching products from Open Food Facts...")

  const response = await fetch(
    "https://world.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=25"
  )

  const json = await response.json()

  const products = json.products
    .filter(p => p.product_name && p.image_front_url)
    .map(p => ({
      name: p.product_name,
      price: (Math.random() * 10 + 1).toFixed(2), // fake price
      unit: "each",
      category: mapCategory(p.categories || ""),
      tag: "EXPRESS",
      image_url: p.image_front_url
    }))

  console.log(`📦 Inserting ${products.length} products...`)

  const { error } = await supabase.from("products").insert(products)

  if (error) {
    console.error("❌ Error inserting products:", error)
  } else {
    console.log("✅ Products inserted successfully!")
  }
}

importProducts()
