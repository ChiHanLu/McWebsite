# 專案風格規格書：未來科技森林 (Digital Biome)

**文件版本:** 1.0
**主題:** 未來 (Future) + 科技 (Technology) + 森林 (Forest)
**專案:** Minecraft 介紹網站

---

## 1. 核心風格理念

### 1.1. 風格名稱
**數位生態域 (Digital Biome)**

### 1.2. 情緒板 (Moodboard)
想像一個處於深夜、被螢光植物照亮的 Minecraft 森林。我們的風格是「有機科技」(Organic-Tech)。使用者介面 (UI) 就像一個投射在森林樹冠層下的「全息投影介面」(Holographic UI)。

它必須同時具備**森林**的沉靜、神秘感，以及**科技**的精確、明亮感，兩者共同營造出**未來**的氛圍。

### 1.3. 關鍵詞
* 生物光 (Bioluminescence)
* 全息投影 (Holographic)
* 乾淨、俐落 (Clean & Sharp)
* 沉浸式 (Immersive)
* 有機的 (Organic)
* 像素化 (Pixelated) ... 但很時尚 (but make it fashion)

---

## 2. 色彩調色盤 (Color Palette)

整體採用**暗色模式 (Dark Mode)** 為主，以突顯「未來」與「科技」的螢光感，並模擬「深夜森林」的氛圍。

| 角色 | 顏色名稱 | 色碼 (HEX) | 用途 |
| :--- | :--- | :--- | :--- |
| **主背景 (Primary BG)** | **深層生物群系 (Deep Biome Dark)** | `#0B1215` | 網站主背景色。接近黑色，但帶有極深的冷色調（如深藍/綠）。 |
| **次背景 (Secondary BG)** | **森林樹冠 (Forest Canopy)** | `#11221C` | 卡片 (Card)、容器、側邊欄的背景色。比主背景亮，帶有明顯的綠色調。 |
| **強調色 (Accent)** | **全息青 (Holo Cyan)** | `#00FFF0` | **[最關鍵顏色]** 按鈕、連結、Hover 效果、標題點綴、Icon。代表「科技」與「未來」的光芒。 |
| **輔助強調色 (Accent 2)** | **螢光綠 (Luminous Lime)** | `#AFFF00` | （可選）用於次要的 CTA 或標籤 (Tags)，與「全息青」搭配使用。 |
| **主要文字 (Text Primary)** | **微光 (Glimmer White)** | `#E0E7EF` | 內文、段落。非純白，以降低對比度，增加閱讀舒適性。 |
| **次要文字 (Text Secondary)** | **岩石灰 (Stone Grey)** | `#8899A6` | 輔助說明文字、時間戳、麵包屑。 |
| **邊框/分隔線** | **科技灰 (Tech Grey)** | `#334155` | 用於分隔線、輸入框邊框，營造「科技」的網格感。 |

---

## 3. 字體排印 (Typography)

我們使用 `next/font` 來優化字體載入。字體選擇需反映「科技感」與「易讀性」。

### 3.1. 標題 (Headings: H1, H2, H3)
* **字體:** `Exo 2` (Google Font) 或 `Orbitron`
* **特性:** 具有未來感、寬闊、幾何線條的無襯線體。
* **風格:**
    * `H1`: 字重 600 (Semibold)，可使用「全息青」(`Holo Cyan`) 或「微光」(`Glimmer White`)。
    * `H2`, `H3`: 字重 500 (Medium)，建議使用「微光」(`Glimmer White`)，可搭配「全息青」的底線或點綴。

### 3.2. 內文 (Body Text: p, span, list)
* **字體:** `Noto Sans TC` (繁體中文) / `Roboto` (英文)
* **特性:** 高度易讀的無襯線體，適用於長篇文章。
* **風格:** 字重 400 (Regular)，顏色為「微光」(`Glimmer White`)。

### 3.3. 數據/代碼 (Data/Code)
* **字體:** `Roboto Mono` 或 `Source Code Pro`
* **特性:** 等寬字體，用於顯示 Block ID、指令、數據（例如生物血量）。
* **風格:** 顏色可使用「全息青」(`Holo Cyan`)，使其在內文中突顯。

---

## 4. 版面與組件風格 (Layout & Component Styling)

融合「森林的有機」與「科技的精確」。

### 4.1. 基礎風格
* **圓角 (Border Radius):** **小或無。** 為了呼應 Minecraft 的「方塊」感與「科技」的銳利感，避免使用大的圓角。
    * 建議 `border-radius: 4px;` 或 `0px`。
* **間距 (Spacing):** 寬鬆。使用 8px 網格系統 (8, 16, 24, 32px...)，創造乾淨、有呼吸感的「未來」介面。

### 4.2. 卡片 (Cards - 用於方塊、生物列表)
* **背景:** `森林樹冠 (Forest Canopy)` (`#11221C`)。
* **邊框:** `1px solid Tech Grey (#334155)`。
* **Hover 效果:**
    1.  邊框變為 `1px solid Holo Cyan (#00FFF0)`。
    2.  卡片整體帶有微弱的 `Holo Cyan` `box-shadow` (光暈效果)，模擬全息投影被觸發。

### 4.3. 按鈕 (Buttons)
* **主要按鈕 (Primary CTA):**
    * **樣式:** "Ghost" (幽靈) 按鈕。
    * **預設:** 透明背景，`Holo Cyan` 邊框，`Holo Cyan` 文字。
    * **Hover:** `Holo Cyan` 實心背景，`Deep Biome Dark` 文字。
* **次要按鈕 (Secondary):**
    * **預設:** 透明背景，`Tech Grey` 邊框，`Glimmer White` 文字。
    * **Hover:** `Tech Grey` 實心背景，`Glimmer White` 文字。

### 4.4. 輸入框 (Inputs - 用於搜索)
* **背景:** `Deep Biome Dark` (`#0B1215`)。
* **邊框:** `1px solid Tech Grey (#334155)`。
* **Focus 效果:** 邊框變為 `1px solid Holo Cyan (#00FFF0)`，並帶有微弱的 `box-shadow` 光暈。

---

## 5. 圖像與圖標 (Imagery & Iconography)

### 5.1. 圖標 (Icons)
* **風格:** 線性、簡潔、銳利 (Line-art, sharp)。
* **庫:** `Lucide Icons` (如原規格書所建議，風格完美契合)。
* **顏色:** 使用「全息青」(`Holo Cyan`) 或「微光」(`Glimmer White`)。

### 5.2. 圖像 (Imagery)
* **內容圖片 (方塊/生物):** 使用高解析度、背景透明的 PNG 圖片。
* **情境圖片 (Hero Banner / 指南封面):**
    * 使用高品質的 Minecraft 遊戲截圖。
    * **主題:** 必須是「森林」、「洞穴」、「夜晚」、「雨天」或「菌絲島」等光線較暗、神秘感較強的生物群系。
    * **後製 (重要):** 在圖片上疊加一層 `Deep Biome Dark` 的透明漸層，並增加「掃描線」(Scan-line) 或「雜訊」(Noise) 效果，使其看起來像是透過「未來科技」的顯示器觀看。

---

## 6. 視覺效果 (Visual Effects)

這是體現「未來科技」的關鍵。

* **光暈 (Glow):**
    * 「全息青」的元素（文字、邊框）應帶有輕微的 `text-shadow` 或 `box-shadow`，使其有發光感。
    * `box-shadow: 0 0 8px rgba(0, 255, 240, 0.5);`
* **漸層 (Gradients):**
    * 可小範圍使用。例如，分隔線可以不是實心 `Tech Grey`，而是從 `Holo Cyan` (10%) 過渡到 `Transparent` (100%) 的線性漸層，模擬光束。
* **背景效果 (Background FX):**
    * (可選 - 效能考量) 在主背景 `Deep Biome Dark` 上，使用非常 subtle (微妙) 的動態粒子效果，或緩慢移動的網格線條，模擬「數位空間」。