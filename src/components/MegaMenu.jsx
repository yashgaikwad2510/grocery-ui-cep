import "../styles/megaMenu.css"

export default function MegaMenu({ data }) {
  if (!data) return null

  return (
    <div className="mega-menu">

      {/* Tabs */}
      <div className="mega-tabs">
        {data.tabs.map((tab, index) => (
          <span
            key={index}
            className={index === 0 ? "active" : ""}
          >
            {tab}
          </span>
        ))}
      </div>

      {/* Columns */}
      <div className="mega-content">
        {data.columns.map((column, colIndex) => (
          <div className="column" key={colIndex}>
            {column.map((item, itemIndex) => (
              <p key={itemIndex}>{item}</p>
            ))}
          </div>
        ))}
      </div>

    </div>
  )
}
