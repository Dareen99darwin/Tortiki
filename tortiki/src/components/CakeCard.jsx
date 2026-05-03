function CakeCard({ cake }) {
    const colors = ["#f5e6e8", "#e6ede4", "#e8e6f5", "#f5f0e3"];
  
    return (
      <div style={{
        background: "#fff",
        borderRadius: "18px",
        overflow: "hidden",
        border: "0.5px solid #d4cec5",
        width: "140px",
        flexShrink: 0,
        cursor: "pointer",
      }}>
        <div style={{
          width: "100%",
          height: "110px",
          background: colors[cake.id % colors.length],
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "44px",
        }}>
          {cake.emoji}
        </div>
        <div style={{ padding: "8px 10px 12px" }}>
          <div style={{ fontSize: "12px", fontWeight: 500, color: "#5A3522" }}>
            {cake.name}
          </div>
          <div style={{ fontSize: "10px", color: "#9e8f87", marginTop: "2px" }}>
            от {cake.minWeight} кг
          </div>
          <div style={{ fontSize: "12px", fontWeight: 500, color: "#5A3522", marginTop: "6px" }}>
            от {cake.price} ₽
          </div>
        </div>
      </div>
    );
  }
  
  export default CakeCard;