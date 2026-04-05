import { useState } from "react";

type MenuType = "popular" | "recommended" | "owned";

function App() {
  const [selectedMenu, setSelectedMenu] = useState<MenuType | null>(null);

  const renderContent = () => {
    switch (selectedMenu) {
      case "popular":
        return <p>인기게임입니다.</p>;
      case "recommended":
        return <p>추천게임입니다.</p>;
      case "owned":
        return <p>내가 가지고 있는 게임입니다.</p>;
      default:
        return <p>메뉴를 선택해주세요.</p>;
    }
  };

  return (
    <div style={{ backgroundColor: "#282c34", minHeight: "100vh", color: "white", textAlign: "center" }}>
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1>게임</h1>

        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", color: "white", borderRadius: "10px",
          textAlign: "center", justifyContent: "center"
         }}>
          <button onClick={() => setSelectedMenu("popular")}>
            인기작품
          </button>

          <button onClick={() => setSelectedMenu("recommended")}>
            추천작품
          </button>

          <button onClick={() => setSelectedMenu("owned")}>
            라이브러리
          </button>
        </div>

        <div style={{ border: "1px solid #ccc", padding: "20px" }}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default App;