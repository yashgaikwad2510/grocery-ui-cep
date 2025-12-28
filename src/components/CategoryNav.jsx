import { useState } from "react"
import MegaMenu from "./MegaMenu"
import { menuData } from "./menuData"
import "../styles/categoryNav.css"
export default function CategoryNav({ setCategory, activeCategory}) {

  const [activeMenu, setActiveMenu] = useState(null)

  return (
    <div
      className="category-wrapper"
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="category-nav">

        <span
        className={`nav-item ${activeCategory === "all" ? "active" : ""}`}
        onClick={() => setCategory("all")}
      >
        <svg viewBox="0 0 24 24">
          <path d="M20 12v7a2 2 0 0 1-2 2H6l-4-4V5a2 2 0 0 1 2-2h7"/>
        </svg>
        all
      </span>

      {/* Prepared & Deli → mega menu only */}
      {/* <span
        className="nav-item"
        onMouseEnter={() => setActiveMenu("deli")}
      >
        <svg viewBox="0 0 24 24">
          <path d="M3 12h18"/>
          <path d="M4 12a8 8 0 0 1 16 0"/>
        </svg>
        Prepared & Deli
      </span> */}

      {/* Produce → filter */}
      <span
        className={`nav-item ${activeCategory === "produce" ? "active" : ""}`}
        onClick={() => setCategory("produce")}
      >
        <svg viewBox="0 0 24 24">
          <path d="M12 7c-4 0-6 3-6 7a6 6 0 0 0 12 0c0-4-2-7-6-7z"/>
          <path d="M12 7c0-2 1-3 3-3"/>
        </svg>
        Produce
      </span>

      {/* Dairy → filter */}
      <span
        className={`nav-item ${activeCategory === "dairy" ? "active" : ""}`}
        onClick={() => setCategory("dairy")}
      >
        <svg viewBox="0 0 24 24">
          <path d="M8 2h8"/>
          <path d="M7 6h10v16H7z"/>
        </svg>
        Dairy
      </span>

      {/* Bakery → filter */}
      <span
        className={`nav-item ${activeCategory === "bakery" ? "active" : ""}`}
        onClick={() => setCategory("bakery")}
      >
        <svg viewBox="0 0 24 24">
          <path d="M4 12c0-4 16-4 16 0v6H4z"/>
        </svg>
        Bakery
      </span>

      {/* Grocery → filter */}
      <span
        className={`nav-item ${activeCategory === "grocery" ? "active" : ""}`}
        onClick={() => setCategory("grocery")}
      >
        <svg viewBox="0 0 24 24">
          <path d="M3 3h2l3 12h10l3-8H7"/>
          <circle cx="9" cy="20" r="1"/>
          <circle cx="18" cy="20" r="1"/>
        </svg>
        Grocery
      </span>



      </div>

      {/* 🔥 MEGA MENU */}
     {activeMenu && (
  <div className="mega-container">
    <MegaMenu data={menuData[activeMenu]} />
  </div>
)}

    </div>
  )
}
