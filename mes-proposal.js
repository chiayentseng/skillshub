const pptxgen = require("pptxgenjs");

// ── Color Palette: Ocean Gradient (工業/製造業感)
const C = {
  navy:    "065A82",
  teal:    "1C7293",
  mid:     "21295C",
  white:   "FFFFFF",
  offwhite:"F0F4F8",
  light:   "CAE9FF",
  gray:    "64748B",
  lgray:   "E2E8F0",
  accent:  "02C39A",  // mint green accent
  warn:    "F96167",  // coral red for pain points
};

const makeShadow = () => ({ type: "outer", blur: 8, offset: 3, angle: 135, color: "000000", opacity: 0.12 });

let pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title   = "MES 系統導入提案";
pres.author  = "顧問團隊";

// ══════════════════════════════════════════
// Slide 1：封面 (深色)
// ══════════════════════════════════════════
{
  let sl = pres.addSlide();
  sl.background = { color: C.mid };

  // 左側藍色色塊
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.35, h: 5.625, fill: { color: C.teal } });

  // 右下裝飾圓
  sl.addShape(pres.shapes.OVAL, { x: 7.8, y: 3.5, w: 3.5, h: 3.5, fill: { color: C.navy }, line: { color: C.navy } });
  sl.addShape(pres.shapes.OVAL, { x: 8.3, y: 4.0, w: 2.5, h: 2.5, fill: { color: C.teal }, line: { color: C.teal } });

  // 主標題
  sl.addText("MES 系統導入提案", {
    x: 0.7, y: 1.5, w: 8, h: 1.0,
    fontSize: 40, bold: true, color: C.white, fontFace: "Arial Black", margin: 0,
  });

  // 副標題
  sl.addText("Manufacturing Execution System", {
    x: 0.7, y: 2.65, w: 8, h: 0.5,
    fontSize: 16, color: C.light, fontFace: "Calibri", margin: 0, charSpacing: 3,
  });

  // 分隔線
  sl.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: 3.25, w: 3.5, h: 0.05, fill: { color: C.accent }, line: { color: C.accent } });

  // 日期 / 公司
  sl.addText("2026 年 Q2　｜　顧問服務部門", {
    x: 0.7, y: 3.5, w: 7, h: 0.4,
    fontSize: 13, color: C.light, fontFace: "Calibri", margin: 0,
  });
}

// ══════════════════════════════════════════
// Slide 2：目錄
// ══════════════════════════════════════════
{
  let sl = pres.addSlide();
  sl.background = { color: C.offwhite };

  // 頂部標題列
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.navy }, line: { color: C.navy } });
  sl.addText("目錄", { x: 0.5, y: 0.15, w: 9, h: 0.7, fontSize: 26, bold: true, color: C.white, fontFace: "Arial", margin: 0 });

  const items = [
    ["01", "現況痛點分析",    "了解工廠目前面臨的核心挑戰"],
    ["02", "MES 解決方案",   "功能模組與核心價值說明"],
    ["03", "導入效益",       "量化效益與 ROI 試算"],
    ["04", "導入計畫",       "分階段時程與里程碑"],
    ["05", "Next Steps",    "行動項目與聯絡窗口"],
  ];

  items.forEach(([num, title, desc], i) => {
    const x = i < 3 ? 0.5 + (i * 3.1) : 1.85 + ((i - 3) * 3.1);
    const y = i < 3 ? 1.4 : 3.3;

    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.8, h: 1.7,
      fill: { color: C.white }, shadow: makeShadow(), line: { color: C.lgray, width: 0.5 } });

    // 數字
    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.8, h: 0.45, fill: { color: C.teal }, line: { color: C.teal } });
    sl.addText(num, { x, y: y + 0.04, w: 2.8, h: 0.38, fontSize: 16, bold: true, color: C.white, align: "center", margin: 0 });

    sl.addText(title, { x: x + 0.12, y: y + 0.52, w: 2.56, h: 0.4,
      fontSize: 13, bold: true, color: C.navy, fontFace: "Arial", margin: 0 });
    sl.addText(desc, { x: x + 0.12, y: y + 0.95, w: 2.56, h: 0.6,
      fontSize: 10, color: C.gray, fontFace: "Calibri", margin: 0, wrap: true });
  });
}

// ══════════════════════════════════════════
// Slide 3：現況痛點
// ══════════════════════════════════════════
{
  let sl = pres.addSlide();
  sl.background = { color: C.offwhite };

  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.navy }, line: { color: C.navy } });
  sl.addText("現況痛點分析", { x: 0.5, y: 0.15, w: 9, h: 0.7, fontSize: 26, bold: true, color: C.white, fontFace: "Arial", margin: 0 });

  const pains = [
    ["📋", "資料孤島",     "生產、品質、設備資料各自獨立，\n無法即時整合分析"],
    ["⏱️", "異常反應慢",  "設備異常平均 15 分鐘才通報，\n損失大量有效稼動時間"],
    ["📊", "報表耗時",    "每日產量報表需人工彙整 2 小時，\n錯誤率高達 12%"],
    ["🔍", "品質追溯難",  "不良品追溯平均需 4 小時，\n無法快速鎖定問題批次"],
  ];

  pains.forEach(([icon, title, desc], i) => {
    const x = 0.4 + (i % 2) * 4.9;
    const y = 1.3 + Math.floor(i / 2) * 1.85;

    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.5, h: 1.6,
      fill: { color: C.white }, shadow: makeShadow(), line: { color: C.lgray, width: 0.5 } });

    // 左側 accent bar
    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.08, h: 1.6, fill: { color: C.warn }, line: { color: C.warn } });

    sl.addText(icon + " " + title, { x: x + 0.22, y: y + 0.15, w: 4.1, h: 0.45,
      fontSize: 14, bold: true, color: C.navy, fontFace: "Arial", margin: 0 });
    sl.addText(desc, { x: x + 0.22, y: y + 0.65, w: 4.1, h: 0.8,
      fontSize: 11, color: C.gray, fontFace: "Calibri", margin: 0, wrap: true });
  });
}

// ══════════════════════════════════════════
// Slide 4：MES 解決方案
// ══════════════════════════════════════════
{
  let sl = pres.addSlide();
  sl.background = { color: C.offwhite };

  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.navy }, line: { color: C.navy } });
  sl.addText("MES 解決方案", { x: 0.5, y: 0.15, w: 9, h: 0.7, fontSize: 26, bold: true, color: C.white, fontFace: "Arial", margin: 0 });

  const modules = [
    ["生產排程", "自動排程 & 工單派發"],
    ["即時監控", "設備狀態 & 稼動儀表板"],
    ["品質管理", "SPC & 不良品追溯"],
    ["設備管理", "預防保養 & 異常警報"],
    ["庫存追蹤", "原物料 & 成品即時庫存"],
    ["報表分析", "自動化報表 & KPI 儀表板"],
  ];

  modules.forEach(([title, desc], i) => {
    const x = 0.4 + (i % 3) * 3.1;
    const y = 1.25 + Math.floor(i / 3) * 1.85;

    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.85, h: 1.6,
      fill: { color: C.white }, shadow: makeShadow(), line: { color: C.lgray, width: 0.5 } });
    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.85, h: 0.42, fill: { color: C.teal }, line: { color: C.teal } });

    sl.addText(title, { x: x + 0.1, y: y + 0.05, w: 2.65, h: 0.35,
      fontSize: 13, bold: true, color: C.white, fontFace: "Arial", margin: 0 });
    sl.addText(desc, { x: x + 0.15, y: y + 0.6, w: 2.55, h: 0.8,
      fontSize: 11, color: C.gray, fontFace: "Calibri", margin: 0, wrap: true });
  });
}

// ══════════════════════════════════════════
// Slide 5：導入效益（含圖表）
// ══════════════════════════════════════════
{
  let sl = pres.addSlide();
  sl.background = { color: C.offwhite };

  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.navy }, line: { color: C.navy } });
  sl.addText("導入效益", { x: 0.5, y: 0.15, w: 9, h: 0.7, fontSize: 26, bold: true, color: C.white, fontFace: "Arial", margin: 0 });

  // 左：KPI 數字
  const kpis = [
    ["↑ 18%", "整體稼動率提升"],
    ["↓ 65%", "異常反應時間縮短"],
    ["↓ 80%", "報表製作時間減少"],
    ["↓ 40%", "不良品率降低"],
  ];

  kpis.forEach(([num, label], i) => {
    const y = 1.2 + i * 1.05;
    sl.addShape(pres.shapes.RECTANGLE, { x: 0.4, y, w: 3.8, h: 0.85,
      fill: { color: C.white }, shadow: makeShadow(), line: { color: C.lgray, width: 0.5 } });
    sl.addShape(pres.shapes.RECTANGLE, { x: 0.4, y, w: 0.08, h: 0.85, fill: { color: C.accent }, line: { color: C.accent } });
    sl.addText(num, { x: 0.6, y: y + 0.05, w: 1.2, h: 0.75, fontSize: 22, bold: true, color: C.navy, fontFace: "Arial Black", margin: 0 });
    sl.addText(label, { x: 1.85, y: y + 0.2, w: 2.2, h: 0.5, fontSize: 12, color: C.gray, fontFace: "Calibri", margin: 0 });
  });

  // 右：長條圖（導入前後比較）
  sl.addChart(pres.charts.BAR, [
    { name: "導入前", labels: ["稼動率%", "異常通報(分)", "報表工時(分)", "不良率%"], values: [72, 15, 120, 5.0] },
    { name: "導入後", labels: ["稼動率%", "異常通報(分)", "報表工時(分)", "不良率%"], values: [85, 5.2, 24, 3.0] },
  ], {
    x: 4.6, y: 1.1, w: 5.2, h: 4.2, barDir: "col", barGrouping: "clustered",
    chartColors: [C.gray, C.accent],
    chartArea: { fill: { color: C.white }, roundedCorners: false },
    catAxisLabelColor: C.gray, valAxisLabelColor: C.gray,
    valGridLine: { color: C.lgray, size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelColor: "1E293B",
    showLegend: true, legendPos: "b", legendColor: C.gray, legendFontSize: 11,
    showTitle: true, title: "導入前後關鍵指標比較", titleColor: C.navy, titleFontSize: 13,
  });
}

// ══════════════════════════════════════════
// Slide 6：導入計畫時程
// ══════════════════════════════════════════
{
  let sl = pres.addSlide();
  sl.background = { color: C.offwhite };

  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 1.0, fill: { color: C.navy }, line: { color: C.navy } });
  sl.addText("導入計畫時程", { x: 0.5, y: 0.15, w: 9, h: 0.7, fontSize: 26, bold: true, color: C.white, fontFace: "Arial", margin: 0 });

  const phases = [
    ["Phase 1", "需求訪談 & 規劃", "Month 1-2", ["現況調查", "需求訪談", "系統規格書"]],
    ["Phase 2", "系統建置 & 整合", "Month 3-4", ["MES 安裝設定", "ERP/設備串接", "資料移轉"]],
    ["Phase 3", "試運行 & 教育訓練", "Month 5",  ["Pilot 試跑", "員工教育訓練", "問題修正"]],
    ["Phase 4", "正式上線 & 驗收", "Month 6",   ["全廠上線", "KPI 驗收", "保固啟動"]],
  ];

  phases.forEach(([phase, title, period, tasks], i) => {
    const x = 0.3 + i * 2.38;

    // 連接線
    if (i < 3) {
      sl.addShape(pres.shapes.RECTANGLE, { x: x + 2.2, y: 1.9, w: 0.18, h: 0.05, fill: { color: C.teal }, line: { color: C.teal } });
    }

    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.2, w: 2.2, h: 4.0,
      fill: { color: C.white }, shadow: makeShadow(), line: { color: C.lgray, width: 0.5 } });
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.2, w: 2.2, h: 0.5, fill: { color: C.teal }, line: { color: C.teal } });

    sl.addText(phase, { x: x + 0.05, y: 1.23, w: 2.1, h: 0.42,
      fontSize: 13, bold: true, color: C.white, align: "center", fontFace: "Arial", margin: 0 });
    sl.addText(title, { x: x + 0.1, y: 1.82, w: 2.0, h: 0.45,
      fontSize: 11, bold: true, color: C.navy, fontFace: "Arial", margin: 0, wrap: true });
    sl.addText(period, { x: x + 0.1, y: 2.32, w: 2.0, h: 0.3,
      fontSize: 10, color: C.accent, fontFace: "Calibri", bold: true, margin: 0 });

    tasks.forEach((task, j) => {
      sl.addText([{ text: task, options: { bullet: true } }], {
        x: x + 0.1, y: 2.75 + j * 0.45, w: 2.0, h: 0.4,
        fontSize: 10, color: C.gray, fontFace: "Calibri", margin: 0,
      });
    });
  });
}

// ══════════════════════════════════════════
// Slide 7：結語 & Next Steps (深色)
// ══════════════════════════════════════════
{
  let sl = pres.addSlide();
  sl.background = { color: C.mid };

  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.35, h: 5.625, fill: { color: C.teal }, line: { color: C.teal } });
  sl.addShape(pres.shapes.OVAL, { x: 7.5, y: 3.2, w: 3.8, h: 3.8, fill: { color: C.navy }, line: { color: C.navy } });

  sl.addText("Next Steps", {
    x: 0.7, y: 0.8, w: 8, h: 0.8, fontSize: 36, bold: true, color: C.white, fontFace: "Arial Black", margin: 0,
  });
  sl.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: 1.75, w: 3.0, h: 0.05, fill: { color: C.accent }, line: { color: C.accent } });

  const steps = [
    "✅  本週確認導入範疇與預算",
    "✅  下週安排現場勘查（½ 天）",
    "✅  兩週內提交系統規格建議書",
    "✅  三週內完成 POC 評估",
  ];

  steps.forEach((s, i) => {
    sl.addText(s, { x: 0.7, y: 2.1 + i * 0.72, w: 7, h: 0.6,
      fontSize: 14, color: C.light, fontFace: "Calibri", margin: 0 });
  });

  sl.addText("感謝您的聆聽　｜　歡迎提問", {
    x: 0.7, y: 5.0, w: 7, h: 0.45, fontSize: 12, color: C.teal, fontFace: "Calibri", margin: 0,
  });
}

// ── 輸出
pres.writeFile({ fileName: "C:/GenAI_Project/skillshub/MES導入提案.pptx" })
  .then(() => console.log("✅ 完成：MES導入提案.pptx"))
  .catch(e => console.error("❌", e));
