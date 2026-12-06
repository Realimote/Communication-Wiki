"use strict";

const model = globalThis.SignalModel;
const byId = id => document.getElementById(id);
const controls = byId("controls");
const snrSlider = byId("snr");
const phaseSlider = byId("phase");
const noiseCalibration = byId("noise-calibration");
const grayInput = byId("gray-input");
const constellation = byId("constellation");
const phasePlot = byId("phase-plot");
const distributionPlot = byId("feature-distribution");
const initialSeed = 2026;
const harmonics = [2, 4, 8];
const trainingFramesPerClass = 30;
const testFramesPerClass = 60;
const distributionSeries = [
  { order: 2, color: "#538540bb" },
  { order: 4, color: "#497a99bb" },
  { order: 8, color: "#946448bb" }
];
let seed = initialSeed;
let frame;
let settings;
let features;
let distribution;
let matrixView;
let matrixCell;

function canvasContext(canvas) {
  const { width, height } = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const pixelWidth = Math.max(1, Math.round(width * ratio));
  const pixelHeight = Math.max(1, Math.round(height * ratio));
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function disc(ctx, x, y, radius) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, model.fullTurn);
  ctx.fill();
}

function circle(ctx, x, y, radius) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, model.fullTurn);
  ctx.stroke();
}

function styleSlider(slider) {
  const fraction = (slider.value - slider.min) / (slider.max - slider.min);
  slider.style.setProperty("--fill", (100 * fraction).toFixed(2) + "%");
}

function renderConstellation() {
  const { ctx, width, height } = canvasContext(constellation);
  const centerX = width / 2;
  const centerY = height / 2 + 2;
  const outerX = centerX - 19;
  const outerY = centerY - 16;
  const extent = Math.max(1.35, ...frame.received.map(({ i, q }) => Math.hypot(i, q)));
  const range = Math.ceil((extent + 0.11) * 2) / 2;
  const unit = Math.min(outerX, outerY) / range;
  const yLimit = outerY / unit;
  const xLimit = outerX / unit;
  const xFor = i => centerX + i * unit;
  const yFor = q => centerY - q * unit;
  const step = range > 3 ? (range > 6 ? 2 : 1) : 0.5;

  ctx.lineWidth = 1;
  ctx.strokeStyle = "#a0cda022";
  for (let x = step; x <= xLimit; x += step) {
    line(ctx, xFor(x), yFor(yLimit), xFor(x), yFor(-yLimit));
    line(ctx, xFor(-x), yFor(yLimit), xFor(-x), yFor(-yLimit));
  }
  for (let y = step; y <= yLimit; y += step) {
    line(ctx, xFor(-xLimit), yFor(y), xFor(xLimit), yFor(y));
    line(ctx, xFor(-xLimit), yFor(-y), xFor(xLimit), yFor(-y));
  }

  ctx.strokeStyle = "#a3c8a461";
  line(ctx, xFor(-xLimit), centerY, xFor(xLimit), centerY);
  line(ctx, centerX, yFor(yLimit), centerX, yFor(-yLimit));

  ctx.fillStyle = "#c5d8c8";
  ctx.font = "12px monospace";
  ctx.textBaseline = "middle";
  ctx.fillText("I", xFor(xLimit) + 5, centerY);
  ctx.fillText("Q", centerX + 7, yFor(yLimit) - 2);
  ctx.fillStyle = "#aec6ae";
  ctx.textAlign = "center";
  const tick = range > 4 ? 2 : 1;
  for (let value = tick; value < xLimit - 0.15; value += tick) {
    ctx.fillText(String(value), xFor(value), centerY + 13);
    ctx.fillText(String(-value), xFor(-value), centerY + 13);
  }
  ctx.textAlign = "left";
  for (let value = tick; value < yLimit - 0.1; value += tick) {
    ctx.fillText(String(value), centerX + 7, yFor(value));
    ctx.fillText(String(-value), centerX + 7, yFor(-value));
  }

  ctx.setLineDash([4, 5]);
  ctx.strokeStyle = "#c3deb37d";
  circle(ctx, centerX, centerY, unit);

  if (settings.regions) {
    ctx.strokeStyle = "#e6d28d";
    frame.ideal.forEach((_, index) => {
      const angle = settings.phaseDegrees * Math.PI / 180 + model.fullTurn * (index + 0.5) / settings.order;
      const i = Math.cos(angle);
      const q = Math.sin(angle);
      const distance = Math.min(xLimit / Math.abs(i), yLimit / Math.abs(q));
      line(ctx, centerX, centerY, xFor(i * distance), yFor(q * distance));
    });
  }
  ctx.setLineDash([]);

  ctx.fillStyle = "#bbf580a0";
  const sampleRadius = frame.received.length > 256 ? 2.25 : 3.0;
  frame.received.forEach(({ i, q }) => disc(ctx, xFor(i), yFor(q), sampleRadius));

  for (const { i, q } of frame.ideal) {
    const x = xFor(i);
    const y = yFor(q);
    ctx.fillStyle = "#173425";
    disc(ctx, x, y, 7.5);
    ctx.strokeStyle = "#d4f994";
    ctx.lineWidth = 2;
    circle(ctx, x, y, 7);
    ctx.fillStyle = "#edffce";
    disc(ctx, x, y, 2.2);
  }

  byId("plot-range").textContent = "Q ±" + yLimit.toFixed(1);
}

function renderPhase() {
  const harmonic = Number(document.querySelector('input[name="harmonic"]:checked').value);
  const feature = features.get(harmonic);
  const { ctx, width, height } = canvasContext(phasePlot);
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) * 0.37;
  ctx.strokeStyle = "#d6e6cf";
  ctx.lineWidth = 1;
  line(ctx, centerX - radius - 12, centerY, centerX + radius + 12, centerY);
  line(ctx, centerX, centerY - radius - 12, centerX, centerY + radius + 12);
  ctx.strokeStyle = "#8dae83";
  circle(ctx, centerX, centerY, radius);
  ctx.fillStyle = "#6aaa4c9c";
  feature.directions.forEach(({ i, q }) => disc(ctx, centerX + i * radius, centerY - q * radius, 2.7));
  const endX = centerX + feature.mean.i * radius;
  const endY = centerY - feature.mean.q * radius;
  ctx.strokeStyle = "#17492b";
  ctx.fillStyle = "#17492b";
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  line(ctx, centerX, centerY, endX, endY);
  disc(ctx, endX, endY, 3);
  disc(ctx, centerX, centerY, 2.4);
  const caption = byId("phase-caption");
  caption.textContent = "外圈点是各样本乘 " + harmonic + " 后的方向，深绿色线段是平均向量（长度 " + feature.magnitude.toFixed(3) + "）。";
}

function formatCoordinate(value) {
  return (Math.round(value * 1000) / 1000).toFixed(3);
}

function renderGrayMapping() {
  const { order, phaseDegrees } = settings;
  const modulation = model.names[order];
  const bitsPerSymbol = Math.log2(order);
  const rows = byId("gray-rows");
  const mapped = byId("gray-symbols");
  const summary = byId("gray-summary");
  const symbols = frame.ideal.map(({ i, q }, index) => ({
    bits: model.grayLabel(index, order),
    angle: (phaseDegrees + index * 360 / order) % 360,
    i: formatCoordinate(i),
    q: formatCoordinate(q)
  }));

  byId("gray-caption").textContent = modulation + " 格雷映射表 · 初相 " + phaseDegrees + "°";
  rows.replaceChildren(...symbols.map((symbol, index) => {
    const row = document.createElement("tr");
    for (const value of [index, symbol.bits, symbol.angle + "°", symbol.i, symbol.q]) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    }
    return row;
  }));

  const bits = grayInput.value.replace(/\s+/g, "");
  const invalid = /[^01]/.test(bits);
  grayInput.setAttribute("aria-invalid", String(invalid));
  mapped.replaceChildren();
  summary.textContent = modulation + " 每 " + bitsPerSymbol + " 比特映射成一个符号。";

  if (invalid) {
    summary.textContent += " 输入可包含 0、1 和空格。";
    return;
  }
  if (!bits) {
    summary.textContent += " 输入后可查看分组及坐标。";
    return;
  }

  const byBits = new Map(symbols.map(symbol => [symbol.bits, symbol]));
  const wholeGroups = bits.length - bits.length % bitsPerSymbol;
  for (let offset = 0; offset < wholeGroups; offset += bitsPerSymbol) {
    const group = bits.slice(offset, offset + bitsPerSymbol);
    const symbol = byBits.get(group);
    const item = document.createElement("li");
    item.textContent = group + " → (" + symbol.i + ", " + symbol.q + ")";
    mapped.append(item);
  }
  const leftover = bits.slice(wholeGroups);
  summary.textContent += " 已映射 " + wholeGroups / bitsPerSymbol + " 个符号。";
  if (leftover) summary.textContent += " 余下「" + leftover + "」待补齐。";
}

function distributionKey() {
  return [settings.snrDb, settings.size, settings.noiseEnabled, settings.calibration, settings.seed].join(":");
}

function updateDistributionSummary() {
  if (!distribution) return;
  const pending = distributionKey() !== distribution.key;
  let summary = distribution.description;
  if (matrixView?.key === distribution.key && matrixCell) {
    const { actual, predicted } = matrixCell;
    summary += " 描边圈出了真实 " + model.names[distribution.series[actual].order] + "、预测 "
      + model.names[distribution.series[predicted].order] + " 的 " + matrixView.counts[actual][predicted] + " 帧。";
  }
  if (pending) summary += " 实验台参数已改变，点「按实验台参数重画」应用。";
  const label = byId("distribution-summary");
  if (label.textContent !== summary) label.textContent = summary;
}

function renderDistribution() {
  if (!distribution || !distributionPlot.clientWidth) return;
  const { ctx, width, height } = canvasContext(distributionPlot);
  const side = Math.min(width - 56, height - 46);
  const left = (width - side) / 2;
  const bottom = height - 28;
  ctx.font = "12px monospace";
  ctx.lineWidth = 1;
  for (const tick of [0, 0.25, 0.5, 0.75, 1]) {
    const x = left + tick * side;
    const y = bottom - tick * side;
    ctx.strokeStyle = tick ? "#d6e6cf" : "#78907c";
    line(ctx, x, bottom, x, bottom - side);
    line(ctx, left, y, left + side, y);
    ctx.fillStyle = "#506354";
    ctx.textAlign = "center";
    ctx.fillText(String(tick), x, bottom + 16);
    ctx.textAlign = "right";
    if (tick) ctx.fillText(String(tick), left - 6, y + 4);
  }
  ctx.fillStyle = "#243e2b";
  ctx.textAlign = "left";
  ctx.fillText("C₂", left + side + 9, bottom + 4);
  ctx.fillText("C₄", left - 17, bottom - side - 6);
  for (const { color, points } of distribution.series) {
    ctx.fillStyle = color;
    for (const [c2, c4] of points) {
      disc(ctx, left + c2 * side, bottom - c4 * side, 3.2);
    }
  }

  if (matrixView?.key === distribution.key && matrixCell) {
    const { actual, predicted } = matrixCell;
    const decisions = matrixView.predictions[actual];
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#163c28";
    distribution.series[actual].points.forEach(([c2, c4], index) => {
      if (decisions[index] === predicted) circle(ctx, left + c2 * side, bottom - c4 * side, 5.5);
    });
  }
}

function sampleFeatureGroups(sampleCount, seedOffset) {
  return distributionSeries.map(({ order, color }) => ({
    order,
    color,
    points: Array.from({ length: sampleCount }, (_, index) => {
      const sample = model.simulate({
        ...settings, order, phaseDegrees: 0,
        seed: (settings.seed * 1009 + order * 100003 + seedOffset + index) >>> 0
      });
      return [model.phaseFeature(sample.received, 2).magnitude, model.phaseFeature(sample.received, 4).magnitude];
    })
  }));
}

function sampleDistribution() {
  const sampleCount = testFramesPerClass;
  const series = sampleFeatureGroups(sampleCount, 0);
  byId("distribution-rows").replaceChildren(...series.map(({ order, points }) => {
    const row = document.createElement("tr");
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = model.names[order];
    row.append(label);
    for (const axis of [0, 1]) {
      const mean = points.reduce((sum, point) => sum + point[axis], 0) / sampleCount;
      const deviation = Math.sqrt(points.reduce((sum, point) => sum + (point[axis] - mean) ** 2, 0) / sampleCount);
      const cell = document.createElement("td");
      cell.textContent = mean.toFixed(3) + " ± " + deviation.toFixed(3);
      row.append(cell);
    }
    return row;
  }));
  const condition = settings.noiseEnabled ? "理论符号 SNR " + frame.theoreticalSnr.toFixed(2) + " dB" : "无噪声";
  distribution = {
    key: distributionKey(),
    series,
    description: condition + "，每类 " + sampleCount + " 帧，每帧 " + settings.size + " 个符号。散点图从实验模型抽样，表格给出各类的离散程度。"
  };
  renderDistribution();
  updateDistributionSummary();
  updateMatrixContext();
}

function updateMatrixContext() {
  if (!matrixView) return;
  let summary = matrixView.context;
  if (matrixView.key && (matrixView.key !== distributionKey() || matrixView.key !== distribution.key)) {
    summary += " 参数或散点批次已变化。重新评估可同步矩阵与散点。";
  }
  const status = byId("matrix-context");
  if (status.textContent !== summary) status.textContent = summary;
}

function renderFrame() {
  const previous = settings;
  settings = {
    order: Number(controls.querySelector('input[name="order"]:checked').value),
    snrDb: Number(snrSlider.value),
    phaseDegrees: Number(phaseSlider.value),
    size: Number(byId("frame-length").value),
    seed,
    noiseEnabled: byId("noise-enabled").checked,
    calibration: noiseCalibration.value,
    regions: byId("regions").checked
  };
  frame = model.simulate(settings);
  features = new Map(harmonics.map(k => [k, model.phaseFeature(frame.received, k)]));

  styleSlider(snrSlider);
  styleSlider(phaseSlider);
  const label = model.names[settings.order];
  const measured = settings.noiseEnabled ? frame.measuredSnr.toFixed(2) : "∞";
  byId("plot-mode").textContent = label;
  byId("feature-mode").textContent = label;
  byId("snr-value").textContent = settings.snrDb + " dB";
  byId("phase-value").textContent = settings.phaseDegrees + "°";
  byId("measured-snr").textContent = measured;
  byId("measured-unit").textContent = settings.noiseEnabled ? "dB" : "无噪声";
  byId("target-variance").textContent = frame.variance.toFixed(4);
  byId("linear-snr").textContent = (10 ** (settings.snrDb / 10)).toFixed(2);
  byId("theoretical-snr").textContent = settings.noiseEnabled ? frame.theoreticalSnr.toFixed(2) + " dB" : "无噪声";
  byId("noise-power").textContent = (2 * frame.variance).toFixed(4);
  byId("noise-sigma").textContent = Math.sqrt(frame.variance).toFixed(4);
  byId("noise-i-power").textContent = frame.powerI.toFixed(4);
  byId("noise-q-power").textContent = frame.powerQ.toFixed(4);
  byId("bit-count").textContent = Math.log2(settings.order);
  byId("angular-gap").textContent = 360 / settings.order + "°";
  byId("plot-description").textContent = label + " 星座图，横轴为 I、纵轴为 Q。初相 " + settings.phaseDegrees
    + " 度，每帧 " + settings.size + " 个符号，" + (settings.noiseEnabled ? "实测 SNR " + measured + " dB。" : "无噪声。");

  document.querySelectorAll("[data-feature-order]").forEach(row => {
    row.classList.toggle("current", Number(row.dataset.featureOrder) === settings.order);
  });
  for (const [k, feature] of features) {
    byId("feature-" + k).value = feature.magnitude;
    byId("feature-value-" + k).textContent = feature.magnitude.toFixed(3);
  }

  renderConstellation();
  renderPhase();
  if (!previous || previous.order !== settings.order || previous.phaseDegrees !== settings.phaseDegrees) renderGrayMapping();
  updateDistributionSummary();
  updateMatrixContext();
}

controls.addEventListener("submit", event => event.preventDefault());
controls.addEventListener("input", renderFrame);
noiseCalibration.addEventListener("input", renderFrame);
grayInput.addEventListener("input", renderGrayMapping);
byId("gray-example").addEventListener("click", () => {
  const mappingUnchanged = settings.order === 4 && settings.phaseDegrees === 0;
  controls.querySelector('input[name="order"][value="4"]').checked = true;
  phaseSlider.value = "0";
  grayInput.value = "01100011";
  renderFrame();
  if (mappingUnchanged) renderGrayMapping();
});
byId("refresh-distribution").addEventListener("click", sampleDistribution);
byId("resample").addEventListener("click", () => {
  seed = (seed + 1) >>> 0;
  renderFrame();
  byId("lab-status").textContent = "已抽取新的一帧，" + settings.size + " 个 " + model.names[settings.order] + " 符号。";
});
byId("reset-lab").addEventListener("click", () => {
  controls.reset();
  seed = initialSeed;
  document.querySelector('input[name="harmonic"][value="4"]').checked = true;
  renderFrame();
  byId("lab-status").textContent = "已恢复默认实验参数和初始帧。";
});
document.querySelector(".fold-picker").addEventListener("input", renderPhase);

renderFrame();
sampleDistribution();
const plotResize = new ResizeObserver(() => {
  renderConstellation();
  renderPhase();
  renderDistribution();
});
plotResize.observe(constellation);
plotResize.observe(phasePlot);
plotResize.observe(distributionPlot);

const labels = Object.values(model.names);
const trainingPoints = [[0.92, 0.83], [0.11, 0.73], [0.15, 0.18]];
const knnC2 = byId("knn-c2");
const knnC4 = byId("knn-c4");
function renderNearestNeighbor() {
  const c2 = Number(knnC2.value);
  const c4 = Number(knnC4.value);
  const distances = trainingPoints.map(([x, y]) => Math.hypot(c2 - x, c4 - y));
  const prediction = labels[distances.indexOf(Math.min(...distances))];
  const marker = byId("knn-query");
  marker.style.setProperty("--x", 100 * c2 + "%");
  marker.style.setProperty("--y", 100 * c4 + "%");
  styleSlider(knnC2);
  styleSlider(knnC4);
  byId("knn-value-c2").textContent = c2.toFixed(3);
  byId("knn-value-c4").textContent = c4.toFixed(3);
  byId("knn-prediction").textContent = prediction;
  byId("knn-plane").setAttribute("aria-label", "待识别帧坐标 " + c2.toFixed(3) + "、" + c4.toFixed(3) + "，最近邻 " + prediction);
  distances.forEach((distance, index) => {
    byId("knn-distance-" + index).textContent = distance.toFixed(3);
  });
}

knnC2.addEventListener("input", renderNearestNeighbor);
knnC4.addEventListener("input", renderNearestNeighbor);
byId("knn-use-frame").addEventListener("click", () => {
  knnC2.value = features.get(2).magnitude.toFixed(3);
  knnC4.value = features.get(4).magnitude.toFixed(3);
  renderNearestNeighbor();
});
renderNearestNeighbor();

const exampleCounts = [[90, 8, 2], [7, 75, 18], [3, 21, 76]];
const fmtPercentage = value => value.toLocaleString("zh-CN", { maximumFractionDigits: 1 }) + "%";
const matrixBody = byId("matrix-body");

function renderMatrix(view) {
  matrixView = view;
  const { counts, caption } = view;
  const rowTotals = counts.map(row => row.reduce((total, value) => total + value, 0));
  const columnTotals = labels.map((_, column) => counts.reduce((total, row) => total + row[column], 0));
  const totalFrames = rowTotals.reduce((total, count) => total + count, 0);
  const correctFrames = counts.reduce((total, row, index) => total + row[index], 0);
  byId("matrix-caption").textContent = caption;
  byId("matrix-accuracy").textContent = fmtPercentage(100 * correctFrames / totalFrames);
  byId("matrix-total").textContent = "准确率是对角线之和 " + correctFrames + " 除以总帧数 " + totalFrames + "。";
  updateMatrixContext();

  const buttons = [];
  matrixBody.replaceChildren(...counts.map((row, actual) => {
    const tr = document.createElement("tr");
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = labels[actual];
    tr.append(label);

    row.forEach((count, predicted) => {
      const td = document.createElement("td");
      const button = document.createElement("button");
      const rowShare = 100 * count / rowTotals[actual];
      button.type = "button";
      button.textContent = String(count);
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", "真实 " + labels[actual] + "，预测 " + labels[predicted] + "，" + count + " 帧");
      button.style.setProperty("--intensity", rowShare + "%");
      button.addEventListener("click", () => {
        matrixCell = { actual, predicted };
        for (const cell of buttons) cell.setAttribute("aria-pressed", String(cell === button));
        const columnShare = columnTotals[predicted] ? fmtPercentage(100 * count / columnTotals[predicted]) : null;
        const detail = byId("matrix-detail");
        if (actual === predicted) {
          const precision = columnShare ? "按预测类别所在列看，精确率是 " + columnShare + "。" : "该列没有预测帧，精确率无定义。";
          detail.textContent = labels[actual] + " 有 " + count + " 帧判对。按真实类别所在行看，召回率是 "
            + fmtPercentage(rowShare) + "。" + precision;
        } else {
          const share = columnShare ? "占全部预测为 " + labels[predicted] + " 的帧的 " + columnShare + "。" : "该列没有预测帧。";
          detail.textContent = "真实 " + labels[actual] + " 被判成 " + labels[predicted] + "，共有 " + count
            + " 帧。它占真实 " + labels[actual] + " 帧的 " + fmtPercentage(rowShare) + "。" + share;
        }
        renderDistribution();
        updateDistributionSummary();
      });
      buttons.push(button);
      td.append(button);
      tr.append(td);
    });
    return tr;
  }));
  // Start on the 8PSK → QPSK cell from the manual's walkthrough.
  buttons[2 * labels.length + 1].click();
}

function showExampleMatrix() {
  renderMatrix({
    counts: exampleCounts,
    caption: "教学示例 · 每类 100 帧",
    context: "当前显示手册例表。仿真评估使用 1-NN，每类各生成 " + trainingFramesPerClass + " 个训练帧和 "
      + testFramesPerClass + " 个独立测试帧。"
  });
}

function nearestClass(point, training) {
  let bestDistance = Infinity;
  let bestClass = 0;
  for (const { features, category } of training) {
    const distance = (point[0] - features[0]) ** 2 + (point[1] - features[1]) ** 2;
    if (distance < bestDistance) {
      bestDistance = distance;
      bestClass = category;
    }
  }
  return bestClass;
}

function evaluateMatrix() {
  sampleDistribution();
  // Train and test use disjoint seed ranges. The chart shows the test samples.
  const training = sampleFeatureGroups(trainingFramesPerClass, testFramesPerClass)
    .flatMap((group, category) => group.points.map(features => ({ features, category })));
  const counts = labels.map(() => labels.map(() => 0));
  const predictions = distribution.series.map((group, actual) => group.points.map(point => {
    const predicted = nearestClass(point, training);
    counts[actual][predicted]++;
    return predicted;
  }));
  const condition = settings.noiseEnabled ? "理论符号 SNR " + frame.theoreticalSnr.toFixed(2) + " dB" : "无噪声";
  renderMatrix({
    counts,
    predictions,
    key: distribution.key,
    caption: "仿真 · 每类 " + testFramesPerClass + " 个独立测试帧",
    context: condition + "，每帧 " + settings.size + " 个符号，种子 " + settings.seed
      + "。每类 " + trainingFramesPerClass + " 帧按当前条件训练 1-NN。点选格子后，散点图会圈出对应的测试帧。"
  });
}

byId("example-matrix").addEventListener("click", showExampleMatrix);
byId("evaluate-matrix").addEventListener("click", evaluateMatrix);
showExampleMatrix();

const quiz = [
  {
    question: "12 比特用 QPSK 或 8PSK 发送，各需要多少个符号？",
    options: ["QPSK 6 个，8PSK 4 个", "QPSK 3 个，8PSK 2 个", "两者都需要 12 个"],
    answer: 0,
    explanation: "QPSK 每符号 2 比特，8PSK 每符号 3 比特。分别用 12 除以 2 和 3。若同为每秒 1,000 符号，比特率为 2,000 和 3,000 比特/秒。"
  },
  {
    question: "初相 0° 的 8PSK 中，从 0 开始计数，索引 3 对应哪个坐标？",
    options: ["(1/√2, 1/√2)", "(−1/√2, 1/√2)", "(−1/√2, −1/√2)"],
    answer: 1,
    explanation: "每步 45°，索引 3 对应 135°，余弦为负、正弦为正。初相 45° 的 QPSK 也包含这一点。"
  },
  {
    question: "单位半径 PSK 在目标 0 dB 下，每路噪声方差是多少？",
    options: ["1", "0.25", "0.5"],
    answer: 2,
    explanation: "0 dB 的线性功率比为 1，复噪声总功率为 1，两路各分 0.5。Q 路标准差是 √0.5。若仅保留 I 路，理论总噪声功率减半，理论 SNR 约为 3.01 dB。单帧实测值还会波动。"
  },
  {
    question: "无噪、四点等量的 QPSK 星座统一转 30°，C₂、C₄ 各是多少？",
    options: ["C₂ = 0，C₄ = 1", "C₂ = 0，C₄ = 0", "C₂ = 1，C₄ = 1"],
    answer: 0,
    explanation: "取模消除公共相位因子。向量乘 2 时相互抵消，乘 4 时完全对齐。QPSK 与 8PSK 的理想 C₈ 均为 1。"
  },
  {
    question: "同一串理想符号的 −5、5、15 dB 版本应该怎样划分？",
    options: ["分别放入训练、验证和测试集", "作为一个分组放入同一集合", "先按 SNR 排序，再逐帧交替切分"],
    answer: 1,
    explanation: "三个版本共享底层符号。按底层帧分组可以让训练和测试保有独立的符号序列。"
  },
  {
    question: "比较教材的 PSK 误符号率曲线与项目的整帧识别曲线，需要核对什么？",
    options: ["只核对两张图谁的横轴范围更大", "只把误符号率取 1 减去它", "横轴的 SNR 口径和纵轴的统计单位"],
    answer: 2,
    explanation: "无编码时 Eₛ = (log₂ M)Eᵦ。教材按符号统计错误，项目按帧统计类别命中。具体类间混淆需结合独立测试集上的矩阵和特征分布。"
  },
  {
    question: "0.6 + 0.8j 的幅度是多少？乘 j 后得到什么？",
    options: ["幅度 1.4，得到 0.8 + 0.6j", "幅度 1，得到 −0.8 + 0.6j", "幅度 1，得到 0.8 − 0.6j"],
    answer: 1,
    explanation: "√(0.6² + 0.8²) = 1。原相位约 53.1°，乘 j 后逆时针转 90°，相位约 143.1°。代数上，j 乘 0.8j 就是 −0.8。"
  },
  {
    question: "线性 SNR 为 50。保持噪声功率不变，把信号功率翻倍，前后的 SNR 分别是多少？",
    options: ["约 16.99 dB 与 20.00 dB", "约 16.99 dB 与 33.98 dB", "约 33.98 dB 与 40.00 dB"],
    answer: 0,
    explanation: "用 10 log₁₀ 处理功率比。50 对应约 16.99 dB，翻倍后为 100，对应 20.00 dB，增加约 3.01 dB。"
  }
];
const correctAnswers = new Set();
const questionHost = byId("quiz-questions");
function updateQuiz() {
  byId("quiz-progress").value = correctAnswers.size;
  byId("quiz-status").textContent = "已答对 " + correctAnswers.size + " / " + quiz.length;
}

quiz.forEach((item, index) => {
  const form = document.createElement("form");
  form.className = "question";
  const fieldset = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = (index + 1) + ". " + item.question;
  const options = document.createElement("div");
  options.className = "answers";
  item.options.forEach((option, position) => {
    const label = document.createElement("label");
    label.className = "answer";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer-" + index;
    input.value = position;
    input.required = true;
    label.append(input, option);
    options.append(label);
  });

  const submit = document.createElement("button");
  submit.className = "quiet-button";
  submit.type = "submit";
  submit.textContent = "核对答案";
  const feedback = document.createElement("p");
  feedback.className = "quiz-feedback";
  feedback.setAttribute("role", "status");
  fieldset.append(legend, options, submit, feedback);
  form.append(fieldset);
  questionHost.append(form);

  form.addEventListener("submit", event => {
    event.preventDefault();
    const choice = Number(form.querySelector("input:checked").value);
    const correct = choice === item.answer;
    feedback.classList.toggle("wrong", !correct);
    feedback.textContent = (correct ? "答对了。 " : "再想一想。 ") + item.explanation;
    if (correct) correctAnswers.add(index);
    else correctAnswers.delete(index);
    updateQuiz();
  });
  form.addEventListener("change", () => {
    feedback.textContent = "";
    feedback.classList.remove("wrong");
    correctAnswers.delete(index);
    updateQuiz();
  });
});

byId("reset-quiz").addEventListener("click", () => {
  questionHost.querySelectorAll("form").forEach(form => form.reset());
  questionHost.querySelectorAll(".quiz-feedback").forEach(feedback => {
    feedback.textContent = "";
    feedback.classList.remove("wrong");
  });
  correctAnswers.clear();
  updateQuiz();
  questionHost.querySelector("input").focus({ preventScroll: true });
});

byId("copy-python").addEventListener("click", async () => {
  const code = byId("python-code").querySelector("code");
  const status = byId("copy-status");
  try {
    await navigator.clipboard.writeText(code.textContent);
    status.textContent = "已复制 NumPy 示例。";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(code);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "代码已选中，可用浏览器的复制命令。";
  }
});

function openCalibration() {
  if (window.location.hash === "#calibration") byId("calibration").open = true;
}
window.addEventListener("hashchange", openCalibration);
openCalibration();
