function BottomNav({ active }) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "space-around",
        background: "#fff",
        borderTop: "0.5px solid #d4cec5",
        padding: "10px 0",
        position: "fixed",
        bottom: 0,
        width: "100%",
      }}>
        {[
          { icon: "🏠", label: "Главная", key: "home" },
          { icon: "🎂", label: "Каталог", key: "catalog" },
          { icon: "🛒", label: "Корзина", key: "cart" },
        ].map((item) => (
          <div key={item.key} style={{
            textAlign: "center",
            fontSize: "9px",
            color: active === item.key ? "#5A3522" : "#9e8f87",
            cursor: "pointer",
          }}>
            <span style={{ fontSize: "18px", display: "block", marginBottom: "2px" }}>
              {item.icon}
            </span>
            {item.label}
          </div>
        ))}
      </div>
    );
  }
  
  export default BottomNav;