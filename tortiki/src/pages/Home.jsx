import { useState } from "react";
import BdayCatFun from "../assets/Bday_cat_fun.png";
import BdayFun from "../assets/Bday_fun.png";
import BdayGirlie from "../assets/Bday_girlie.png";
import BdayGuy from "../assets/Bday_guy.png";
import BdayRuRed from "../assets/Bday_ru_red.png";
import BdayStarFun from "../assets/Bday_star_fun.png";
import BottomNav from "../components/BottomNav";

const banners = [
  { id: 1, text: "Торт с любовью", sub: "Доставка по Москве", btn: "Выбрать торт", bg: "#5A3522" },
  { id: 2, text: "На день рождения", sub: "Кастомизируй сам", btn: "Начать", bg: "#7a4a32" },
  { id: 3, text: "Сладкий подарок", sub: "Для любого случая", btn: "Смотреть", bg: "#4a2a18" },
];

const occasions = [
  { id: 1, emoji: "🎂", label: "День Рождения" },
  { id: 2, emoji: "💍", label: "Годовщина" },
  { id: 3, emoji: "🎮", label: "Игры" },
  { id: 4, emoji: "👸", label: "Для неё" },
  { id: 5, emoji: "🤴", label: "Для него" },
  { id: 6, emoji: "👶", label: "Рождение ребёнка" },
  { id: 7, emoji: "🎀", label: "Гендер Пати" },
  { id: 8, emoji: "🎓", label: "Выпускной" },
];

const segments = [
  {
    id: 1, emoji: "🎂", title: "День рождения",
    cakes: [
        { id: 1, name: "С котиком", price: "от 2 800 ₽", bg: "#f5e6e8", tag: null, img: BdayCatFun },
        { id: 2, name: "Смешные", price: "от 2 400 ₽", bg: "#f5f0e3", tag: null, img: BdayFun },
        { id: 3, name: "С цветочками", price: "от 3 500 ₽", bg: "#f5e6e8", tag: "Новинка", img: BdayGirlie },
        { id: 4, name: "На английском", price: "от 3 000 ₽", bg: "#e8e6f5", tag: null, img: BdayGuy },
        { id: 5, name: "На русском", price: "от 2 600 ₽", bg: "#fde8d8", tag: null, img: BdayRuRed },
        { id: 6, name: "Смешные", price: "от 2 900 ₽", bg: "#e8f0f5", tag: "Хит", img: BdayStarFun },
      ],
  },
  {
    id: 2, emoji: "💍", title: "Свадьба",
    cakes: [
      { id: 7, name: "Белоснежный", price: "от 5 000 ₽", bg: "#f5f0e3", tag: null },
      { id: 8, name: "Цветочный", price: "от 4 500 ₽", bg: "#f5e6e8", tag: null },
      { id: 9, name: "Классика", price: "от 4 000 ₽", bg: "#e8e6f5", tag: null },
      { id: 10, name: "Ярусный", price: "от 7 000 ₽", bg: "#e6ede4", tag: "Топ" },
      { id: 11, name: "Нежный розовый", price: "от 4 800 ₽", bg: "#f5e6e8", tag: null },
      { id: 12, name: "Лепестки роз", price: "от 5 500 ₽", bg: "#fde8d8", tag: "Новинка" },
    ],
  },
  {
    id: 3, emoji: "🎓", title: "Выпускной",
    cakes: [
      { id: 13, name: "Диплом", price: "от 2 600 ₽", bg: "#e6ede4", tag: null },
      { id: 14, name: "Мантия", price: "от 2 800 ₽", bg: "#f5e6e8", tag: null },
      { id: 15, name: "Звёзды", price: "от 2 400 ₽", bg: "#f5f0e3", tag: "Новинка" },
      { id: 16, name: "Успех", price: "от 3 000 ₽", bg: "#e8e6f5", tag: null },
      { id: 17, name: "Ты смогла!", price: "от 2 500 ₽", bg: "#fde8d8", tag: null },
      { id: 18, name: "Наконец-то", price: "от 2 700 ₽", bg: "#e8f0f5", tag: "Хит" },
    ],
  },
];

const cakeEmojis = ["🎂", "🍰", "🧁", "🎀", "🍫", "🍑"];

const tagColors = {
  "Новинка": "#6fc701",
  "Хит": "#a32c81",
  "Топ": "#f21600",
};

export default function Home() {
  const [activeBanner, setActiveBanner] = useState(0);

  return (
    <div style={{ background: "#f9f9f9", minHeight: "100vh", paddingBottom: "70px", fontFamily: "Poppins, sans-serif" }}>

      {/* ── HEADER поверх баннера ── */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, zIndex: 10,
        padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{
          background: "rgba(0,0,0,0.35)", borderRadius: "25px",
          padding: "7px 16px", cursor: "pointer",
        }}>
          <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "11px", fontWeight: 300 }}>Доставка в</div>
          <div style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>Москва ▾</div>
        </div>
        <div style={{
          background: "rgba(0,0,0,0.35)", borderRadius: "50%",
          width: "38px", height: "38px", display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: "18px", cursor: "pointer",
        }}>🔍</div>
      </div>

      {/* ── БАННЕР СЛАЙДЕР ── */}
      <div style={{ position: "relative", height: "60vw", maxHeight: "320px", background: banners[activeBanner].bg, overflow: "hidden" }}>
        <div style={{ fontSize: "80px", position: "absolute", right: "-10px", bottom: "-10px", opacity: 0.3 }}>🎂</div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "24px 24px 44px" }}>
          <div style={{ color: "#fff", fontSize: "26px", fontWeight: 600, lineHeight: 1.2, marginBottom: "4px", textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}>
            {banners[activeBanner].text}
          </div>
          <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px", marginBottom: "14px" }}>
            {banners[activeBanner].sub}
          </div>
          <div style={{
            background: "#EC9DAC", color: "#5A3522", borderRadius: "25px",
            padding: "10px 22px", fontSize: "13px", fontWeight: 600,
            display: "inline-block", cursor: "pointer",
          }}>
            {banners[activeBanner].btn}
          </div>
        </div>
        {/* Pagination */}
        <div style={{ position: "absolute", bottom: "16px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "5px" }}>
          {banners.map((_, i) => (
            <div key={i} onClick={() => setActiveBanner(i)} style={{
              width: i === activeBanner ? "24px" : "7px", height: "4px",
              background: i === activeBanner ? "#EC9DAC" : "rgba(255,255,255,0.5)",
              borderRadius: "3px", cursor: "pointer", transition: "all 0.3s",
            }} />
          ))}
        </div>
      </div>

      {/* ── DISCOVER NEW IDEAS ── */}
      <div style={{ padding: "20px 14px 0" }}>
        <div style={{ fontSize: "17px", fontWeight: 600, color: "#111", marginBottom: "12px" }}>
          Выбери свой торт
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          {[
            { label: "Кастомный торт", btn: "Начать", bg: "#5A3522", img: "✏️" },
            { label: "Наши подборки", btn: "Смотреть", bg: "#EC9DAC", img: "🎀" },
          ].map((item, i) => (
            <div key={i} style={{
              flex: 1, background: item.bg, borderRadius: "14px",
              padding: "16px 14px", cursor: "pointer", position: "relative",
              overflow: "hidden", minHeight: "120px",
            }}>
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>{item.img}</div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: "14px", lineHeight: 1.2, marginBottom: "10px" }}>
                {item.label}
              </div>
              <div style={{
                background: "rgba(255,255,255,0.25)", borderRadius: "14px",
                padding: "5px 12px", display: "inline-block",
                color: "#fff", fontSize: "12px", fontWeight: 500,
              }}>
                {item.btn}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ТОРТ ДЛЯ КАЖДОГО СЛУЧАЯ ── */}
      <div style={{ padding: "24px 0 0" }}>
        <div style={{ fontSize: "17px", fontWeight: 600, color: "#111", padding: "0 14px", marginBottom: "14px" }}>
          Торт для каждого случая
        </div>
        <div style={{
          display: "flex", flexDirection: "row",
          overflowX: "auto", gap: "10px", padding: "0 14px 4px",
          scrollbarWidth: "none", WebkitOverflowScrolling: "touch",
        }}>
          {occasions.map((occ) => (
            <div key={occ.id} style={{ textAlign: "center", cursor: "pointer", width: "72px" }}>
              <div style={{
                width: "60px", height: "60px", background: "#fff",
                borderRadius: "14px", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "26px", margin: "0 auto 5px",
                boxShadow: "0 1px 5px rgba(0,0,0,0.09)",
              }}>
                {occ.emoji}
              </div>
              <div style={{ fontSize: "10px", color: "#444", fontWeight: 500, lineHeight: 1.2 }}>
                {occ.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── СЕГМЕНТЫ ── */}
      {segments.map((seg) => (
        <div key={seg.id} style={{ padding: "24px 0 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 14px", marginBottom: "12px" }}>
            <div style={{ fontSize: "17px", fontWeight: 600, color: "#111" }}>
              <span style={{ marginRight: "5px" }}>{seg.emoji}</span>{seg.title}
            </div>
          </div>

          {/* Сетка 2 колонки */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "10px", padding: "0 14px" }}>
            {seg.cakes.map((cake, i) => (
              <div key={cake.id} style={{
                background: "#fff", borderRadius: "10px",
                boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
                overflow: "hidden", cursor: "pointer", position: "relative",
              }}>
                {cake.tag && (
                  <div style={{
                    position: "absolute", top: "8px", right: "0",
                    background: tagColors[cake.tag] || "#EC9DAC",
                    color: "#fff", fontSize: "11px", fontWeight: 700,
                    padding: "2px 7px", borderRadius: "6px 0 0 6px",
                  }}>
                    {cake.tag}
                  </div>
                )}
                <div style={{
                  height: "160px", background: cake.bg,
                  display: "flex", alignItems: "flex-end", justifyContent: "center",
                  overflow: "hidden", paddingBottom: "4px",
                }}>
{cake.img
  ? <img src={cake.img} alt={cake.name} style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }} />
  : <div style={{ fontSize: "60px", lineHeight: 1 }}>{cakeEmojis[i % cakeEmojis.length]}</div>
}                </div>
                <div style={{ padding: "8px 10px 10px" }}>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#111", marginBottom: "3px" }}>{cake.name}</div>
                  <div style={{ fontSize: "13px", color: "#EC9DAC", fontWeight: 600 }}>{cake.price}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Explore more */}
          <div style={{ padding: "12px 14px 0" }}>
            <div style={{
              border: "1.5px solid #EC9DAC", borderRadius: "25px", padding: "11px",
              textAlign: "center", fontSize: "13px", color: "#EC9DAC",
              fontWeight: 600, cursor: "pointer",
            }}>
              Смотреть все
            </div>
          </div>
        </div>
      ))}

      <BottomNav active="home" />
    </div>
  );
}