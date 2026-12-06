---
title: "数字调制识别实验室"
description: "改变信噪比、初相和帧长，观察 BPSK、QPSK、8PSK 星座，再用整帧相位特征做分类。"
---

# 数字调制识别实验室

改变信噪比、初相和帧长，观察 BPSK、QPSK、8PSK 星座，再用整帧相位特征做分类。

<nav class="lab-jump" aria-label="实验室目录"><a href="#lab">星座实验台</a><a href="#features">相位特征</a><a href="#guide">学习手册</a><a href="#classification">最近邻分类</a><a href="#matrix">混淆矩阵</a><a href="#quiz">八道自测</a><a href="../references/fan-7/">第 7 版选读</a></nav>

<section id="lab" class="lab" aria-labelledby="lab-title">
      <h2 id="lab-title" class="sr-only">星座实验台</h2>
      <div class="lab-grid">
        <figure class="plot-card">
          <div class="plot-head">
            <div>
              <span class="plot-label">复基带 · I/Q</span>
              <h3>星座图</h3>
            </div>
            <span class="plot-tag" id="plot-mode">QPSK</span>
          </div>
          <div class="constellation-wrap">
            <canvas id="constellation" role="img" aria-describedby="plot-description">I/Q 星座图</canvas>
          </div>
          <figcaption class="plot-caption">
            <span><i class="legend-ideal" aria-hidden="true"></i>理想星座</span>
            <span><i class="legend-observed" aria-hidden="true"></i>接收样本</span>
            <span class="unit-circle-legend"><i class="legend-circle" aria-hidden="true"></i>单位圆</span>
            <span id="plot-range" class="plot-range">I/Q ±2</span>
          </figcaption>
          <p class="sr-only" id="plot-description">星座图横轴为 I，纵轴为 Q。图随右侧实验参数更新。</p>
        </figure>
        <form class="control-card" id="controls">
          <div class="control-head">
            <h3>实验参数</h3>
            <button class="quiet-button reset-button" type="button" id="reset-lab">重置</button>
          </div>
          <fieldset class="modulation">
            <legend>调制方式</legend>
            <div class="radio-strip">
              <label><input type="radio" name="order" value="2"><span>BPSK</span></label>
              <label><input type="radio" name="order" value="4" checked><span>QPSK</span></label>
              <label><input type="radio" name="order" value="8"><span>8PSK</span></label>
            </div>
          </fieldset>
          <div class="slider-group">
            <div class="field-title"><label for="snr">目标符号 SNR</label><output id="snr-value" for="snr">10 dB</output></div>
            <input type="range" id="snr" min="-10" max="25" value="10" step="1">
            <div class="scale" aria-hidden="true"><span>−10 dB</span><span>25 dB</span></div>
          </div>
          <div class="slider-group">
            <div class="field-title"><label for="phase">星座初相</label><output id="phase-value" for="phase">45°</output></div>
            <input type="range" id="phase" min="0" max="359" value="45" step="1">
            <div class="scale" aria-hidden="true"><span>0°</span><span>359°</span></div>
          </div>
          <div class="field-title frame-field">
            <label for="frame-length">每帧符号数</label>
            <select id="frame-length">
              <option value="16">16</option><option value="64">64</option><option value="128" selected>128</option>
              <option value="256">256</option><option value="512">512</option>
            </select>
          </div>
          <div class="control-options">
            <label class="check"><input type="checkbox" id="noise-enabled" checked><span>显示加噪</span></label>
            <label class="check"><input type="checkbox" id="regions"><span>判决边界</span></label>
          </div>
          <button class="button button-primary resample" id="resample" type="button">换一帧<span class="dice" aria-hidden="true"></span></button>
        </form>
      </div>
      <dl class="stats" aria-label="实验读数">
        <div><dt>实测 SNR</dt><dd><span id="measured-snr">—</span><small id="measured-unit">dB</small></dd></div>
        <div><dt>I/Q 单路设定方差</dt><dd id="target-variance">0.0500</dd></div>
        <div><dt>符号信息量</dt><dd><span id="bit-count">2</span><small>比特 / 符号</small></dd></div>
        <div><dt>相邻星座点角差</dt><dd id="angular-gap">90°</dd></div>
      </dl>
      <p class="lab-hint" id="lab-status" aria-live="polite">拖动信噪比观察同一帧，点「换一帧」可重新抽取符号和噪声。</p>
      <div class="project-reading"><span>实验配套阅读</span><a href="../prep/signals/sinusoids/">I/Q 的复数表示</a><a href="../prep/probability/white-noise/">高斯白噪声</a><a href="../topics/modulation/psk/">数字调制与星座</a><a href="../topics/signals/iq/">复基带与信号空间</a><a href="../topics/signals/random-process/">随机过程与 AWGN</a></div>
      <details class="lesson lab-calibration" id="calibration">
        <summary><span>噪声定标实验 · 3 dB 的差值从哪来？</span></summary>
        <div class="lesson-body">
          <p>把目标设为 10 dB，比较下面三种写法。切换时沿用当前帧与随机数，只改缩放系数。开启「显示加噪」即可在星座图上对照变化。</p>
          <div class="field-title calibration-field">
            <label for="noise-calibration">每路噪声方差的写法</label>
            <select id="noise-calibration" form="controls">
              <option value="standard">正确：Pₛ / (2γ)</option>
              <option value="double">漏除以 2：Pₛ / γ</option>
              <option value="unscaled">两路都用标准正态：1</option>
            </select>
          </div>
          <dl class="reading-grid" aria-label="噪声定标读数">
            <div><dt>目标线性比 γ</dt><dd id="linear-snr">10.00</dd></div>
            <div><dt>理论符号 SNR</dt><dd id="theoretical-snr">10.00 dB</dd></div>
            <div><dt>复噪声设定功率</dt><dd id="noise-power">0.1000</dd></div>
            <div><dt>单路设定标准差</dt><dd id="noise-sigma">0.2236</dd></div>
            <div><dt>I 路实测噪声功率</dt><dd id="noise-i-power">—</dd></div>
            <div><dt>Q 路实测噪声功率</dt><dd id="noise-q-power">—</dd></div>
          </dl>
          <p class="muted">复噪声总功率是两路之和。单位功率信号遇到两路方差都为 1 的噪声时，线性 SNR 为 $\frac12$，对应 −3.01 dB。</p>
        </div>
      </details>
      <noscript><p class="lab-hint">启用 JavaScript 后即可操作实验台、自测和矩阵。下方学习手册与教材页码可直接阅读。</p></noscript>
    </section>

<section class="section" id="features" aria-labelledby="feature-title">
      <div class="section-head">
        <div><p class="section-kicker">随实验台更新</p><h2 id="feature-title">相位怎样区分整帧？</h2></div>
        <p>先把每个接收样本的相位乘以 k，再从单位圆上平均向量。向量越一致，$C_k$ 越接近 1。</p>
      </div>
      <div class="feature-layout">
        <div class="paper feature-card">
          <div class="mini-heading"><h3>当前帧的相位特征</h3><span id="feature-mode" class="mono">QPSK</span></div>
          <div class="bar-list">
            <div class="feature-row"><label for="feature-2">$C_2$</label><meter id="feature-2" min="0" max="1" value="0"></meter><output id="feature-value-2">—</output></div>
            <div class="feature-row"><label for="feature-4">$C_4$</label><meter id="feature-4" min="0" max="1" value="0"></meter><output id="feature-value-4">—</output></div>
            <div class="feature-row"><label for="feature-8">$C_8$</label><meter id="feature-8" min="0" max="1" value="0"></meter><output id="feature-value-8">—</output></div>
          </div>
          <table class="data-table feature-table">
            <caption>等概、无噪星座的总体值</caption>
            <thead><tr><th scope="col">调制</th><th scope="col">$C_2$</th><th scope="col">$C_4$</th><th scope="col">$C_8$</th></tr></thead>
            <tbody>
              <tr data-feature-order="2"><th scope="row">BPSK</th><td>1</td><td>1</td><td>1</td></tr>
              <tr data-feature-order="4" class="current"><th scope="row">QPSK</th><td>0</td><td>1</td><td>1</td></tr>
              <tr data-feature-order="8"><th scope="row">8PSK</th><td>0</td><td>0</td><td>1</td></tr>
            </tbody>
          </table>
        </div>
        <div class="paper fold-card">
          <div class="mini-heading"><h3>相位乘 k</h3>
            <fieldset class="fold-picker">
              <legend class="sr-only">相位倍数</legend>
              <div class="radio-strip">
                <label><input type="radio" name="harmonic" value="2"><span>×2</span></label>
                <label><input type="radio" name="harmonic" value="4" checked><span>×4</span></label>
                <label><input type="radio" name="harmonic" value="8"><span>×8</span></label>
              </div>
            </fieldset>
          </div>
          <canvas id="phase-plot" role="img" aria-describedby="phase-caption">相位折叠图</canvas>
          <p class="muted" id="phase-caption">外圈点是各样本乘 k 后的单位向量方向，深绿色线段是它们的平均向量。</p>
        </div>
      </div>
      <div class="paper distribution-card" id="distribution">
        <div class="distribution-head">
          <div>
            <h3>看看很多帧会聚成什么形状</h3>
            <p class="muted">每点是一帧，横轴 $C_2$，纵轴 $C_4$。试试把实验台的 SNR 从 15 dB 降到 −5 dB，再比较 16 和 256 个符号的帧长。</p>
          </div>
          <button class="quiet-button" id="refresh-distribution" type="button">按实验台参数重画</button>
        </div>
        <canvas id="feature-distribution" role="img" aria-describedby="distribution-summary">三类调制的帧级相位特征散点图</canvas>
        <p id="distribution-summary" class="muted" role="status"></p>
        <ul class="distribution-legend knn-legend" aria-label="散点图图例">
          <li><i class="knn-bpsk" aria-hidden="true"></i>BPSK</li><li><i class="knn-qpsk" aria-hidden="true"></i>QPSK</li><li><i class="knn-8psk" aria-hidden="true"></i>8PSK</li>
        </ul>
        <div class="table-wrap">
          <table class="data-table">
            <caption>每类帧特征的均值 ± 帧间标准差</caption>
            <thead><tr><th scope="col">调制</th><th scope="col">$C_2$</th><th scope="col">$C_4$</th></tr></thead>
            <tbody id="distribution-rows"></tbody>
          </table>
        </div>
      </div>
    </section>

<span id="guide"></span>

## 学习手册

从比特映射和噪声定标读起，可以对照[《通信原理》第 7 版选读](../references/fan-7/)。

### 预备知识 · 复数、分贝和方差

**复数是一个箭头。** $I + jQ$ 同时存横坐标 I 和纵坐标 Q。幅度是 $\sqrt{I^2+Q^2}$，相位用 $\operatorname{atan2}(Q, I)$。例如 $0.6 + 0.8j$ 的幅度为 1，相位约 53.1°。乘 j 会逆时针旋转 90°，结果是 $-0.8 + 0.6j$。原点的方向未定义。

**分贝把倍率换成加减。** 功率比用 $10\log_{10}$，反过来用 $10^{\mathrm{dB}/10}$。功率翻倍约加 3.01 dB，十倍加 10 dB。比较同阻抗下的电压幅度时，功率与幅度平方成正比，所以才用 $20\log_{10}$。

**标准差衡量波动。** 先求数值与均值的差，把差平方后取平均得到方差。方差的平方根是标准差。把均值为 0、标准差为 1 的高斯随机数乘 σ，标准差就变成 σ，方差变成 $\sigma^2$。

### 从比特到 I/Q 星座

每 b 个比特选择一个符号，$M=2^b$。BPSK、QPSK、8PSK 每符号分别承载 1、2、3 比特。一帧是给分类器的一段固定长度观测，同一帧采用同一种调制。无编码时，比特率 $R_b=bR_s$。

$$
s_m = \exp\!\left[j\left(\frac{2\pi m}{M} + \phi_0\right)\right] = I + jQ
$$

归一化后的 PSK 星座点在单位圆上。横向为 I，纵向为 Q。普通 $\arctan(Q/I)$ 会把 $(1, 1)$ 和 $(-1, -1)$ 都算成 45°，而 $\operatorname{atan2}(Q, I)$ 能区分两者。由于不同调制可能共享某些点，项目用整帧的分布作判断。

实带通波形等于 $I(t)\cos(2\pi f_ct)-Q(t)\sin(2\pi f_ct)$。在一个简化例子里，I、Q 在整数个载波周期内保持常量。接收端分别乘 $2\cos(2\pi f_ct)$ 和 $-2\sin(2\pi f_ct)$ 再取平均，恢复 I 和 Q。交叉项的平均为零，$\cos^2(2\pi f_ct)$ 和 $\sin^2(2\pi f_ct)$ 的平均是 $\frac12$。更一般的相干接收用混频与低通提取基带。

首版假设理想同步，直接用每符号一个复数样本作图。即使 BPSK 在初相 0° 时的发射点都在实轴，接收样本的 Q 路仍有噪声。

> **例题 · 格雷映射**
>
> 设 QPSK 初相为 0°，从正 I 轴逆时针标记 00、01、11、10。01100011 分成 01、10、00、11，对应 j、−j、1、−1。格雷映射让相邻点的标签只差一位，跳到非相邻点时可能错多位。

<div class="gray-demo">
  <div class="mini-heading">
    <h3 id="gray-title">比特到星座</h3>
    <button class="quiet-button" id="gray-example" type="button">载入例题</button>
  </div>
  <label for="gray-input">输入比特串</label>
  <input id="gray-input" type="text" inputmode="numeric" spellcheck="false" maxlength="64" value="01100011" aria-describedby="gray-summary">
  <p id="gray-summary" class="muted" role="status">使用实验台的调制方式与初相。</p>
  <ol id="gray-symbols" class="gray-symbols" aria-label="比特映射结果"></ol>
  <div class="table-wrap">
    <table class="data-table">
      <caption id="gray-caption">格雷映射表</caption>
      <thead><tr><th scope="col">索引 m</th><th scope="col">比特</th><th scope="col">角度</th><th scope="col">I</th><th scope="col">Q</th></tr></thead>
      <tbody id="gray-rows"></tbody>
    </table>
  </div>
  <p class="muted">I、Q 坐标保留三位小数。</p>
</div>

第 7 版 [§7.1.3、§7.4.3](../references/fan-7/#read-psk)。PDF 225 页图 7-33、7-34 分别画出 8PSK 和 QPSK。图 7-34 在正 I 轴标 01，本页例题在正 I 轴标 00。两套都是格雷标号，做仿真时发射与判决须共用同一张映射表。

### 复高斯噪声与 SNR 定标

首版符号时刻模型为 $r = s + n$。I、Q 两路噪声是独立零均值高斯变量。用 $P_s$ 表示干净复样本的平均平方模，用 $P_n$ 表示复噪声的平均平方模，两路等方差时 $P_n=2\sigma^2$。

$$
\gamma = 10^{\mathrm{SNR}_{\mathrm{dB}}/10} = \frac{P_s}{P_n}, \qquad \sigma^2 = \frac{P_s}{2\gamma}
$$

> **例题 · 目标 10 dB**
>
> 单位功率 PSK 有 $P_s=1$。先得到线性比 $\gamma = 10$，再算总噪声功率 $\frac1{10}=0.1$。两路各分 0.05，标准正态随机数各乘 $\sqrt{0.05}\approx 0.2236$。

仿真用 $10\log_{10}\!\left(\frac{\sum_i |s_i|^2}{\sum_i |r_i-s_i|^2}\right)$ 回算 SNR，需要知道干净符号 s。例如 200 个单位幅度符号、实测噪声能量 25，得到 $10\log_{10}(200/25)\approx 9.03\,\mathrm{dB}$。对独立复 AWGN，200 符号帧的实测 SNR 标准差约为 0.31 dB。排查定标时，把多帧的信号和噪声能量分别汇总后再取比。

在单位能量正交基的判决坐标中，单路噪声方差为 $\frac{N_0}{2}$，符号 SNR 对应 $E_s/N_0$。无编码时 $E_s=bE_b$。同设 10 dB 的 $E_s/N_0$，BPSK、QPSK、8PSK 的 $E_b/N_0$ 分别约为 10.00、6.99、5.23 dB。

比较性能前先固定比较口径。同一 $E_s/N_0$ 下，高阶 PSK 的每比特能量较低、相邻点更密。在相同 $E_b/N_0$ 下，相干格雷 QPSK 与相干 BPSK 的理论 BER 相同。

[在实验台比较三种加噪写法](#calibration)

第 7 版 [§3.5.1、§3.7、§4.3.1](../references/fan-7/#read-awgn)。从书中的加性信道取单位增益，再在符号坐标上给 I、Q 两路各加独立高斯噪声，就得到本实验台的模型。

### 相位统计与帧长

当三种 PSK 都用单位半径且 SNR 相同，圆对称复 AWGN 使它们的接收幅度边缘分布相同。相位统计保留了星座的角间隔信息。179° 与 −179° 的方向都靠近负实轴，计算角度时可以先把角度转换成单位向量。

$$
C_k = \left|\frac{1}{N}\sum_{i=1}^{N} \exp(jk\,\arg r_i)\right|
$$

先平均单位向量，再取平均向量的长度。以初相 0° 的 QPSK 为例，四个角度乘 4 得 0°、360°、720°、1080°，绕回单位圆后全指同一方向。乘 2 后有两对相反向量，四点等权时恰好抵消。

有限帧中各星座点出现次数会波动。例如相位序列 0°、0°、0°、90° 给出 $C_2=\left|\frac{1+1+1-1}{4}\right|=0.5$。无噪时只要 k 是 M 的整数倍，即使各点出现次数不同，所有向量仍对齐，$C_k$ 精确等于 1。

强噪声下，相位的总体分布趋近均匀，有限帧仍会留下随机残量。若每个相位都独立均匀，对正整数 k，平均向量平方模中的交叉项期望为零，于是 $C_k$ 的均方根为 $\frac{1}{\sqrt N}$。128 符号帧约是 0.088。有限 −5 dB 时可保留部分类间差异，应比较实际特征分布。

整帧统一旋转 φ 时，向量和整体乘上模为 1 的 $\exp(jk\phi)$，因此 $C_k$ 保持原值。频偏使旋转逐符号累积，影响取决于 k、频偏和帧长。以无噪 QPSK、1,000 符号/秒、频偏 2.5 Hz 为例，乘 4 后每个符号多转 3.6°。100 个箭头均匀排成一圈，所以 $C_4$ 从 1 变为 0。

先看第 7 版 [§7.4.3](../references/fan-7/#read-psk) 的等角星座，再看 [§3.6](../references/fan-7/#read-awgn) 图 3-5(b) 的相位分布。这里的 $C_2$、$C_4$ 来自本项目对星座相位结构的推导。

### 符号判决、SER、BER 与识别准确率

已知星座、等概符号和等方差独立 AWGN 时，最优单符号判决选择欧氏距离最小的点。单位半径 MPSK 的相邻点距离是 $2\sin(\pi/M)$，判决扇区的半角是 $\pi /M$。QPSK 初相 0° 时，接收点 $0.6 + 0.4j$ 到 1 的平方距离为 0.32，到 j 为 0.72，因此判为 1。打开实验台的「判决边界」可以看到扇区。

<div class="table-wrap"><table class="data-table">
  <thead><tr><th scope="col">指标</th><th scope="col">计算方法</th></tr></thead>
  <tbody><tr><th scope="row">SER</th><td>判错符号数 ÷ 发送符号总数</td></tr><tr><th scope="row">BER</th><td>判错比特数 ÷ 发送比特总数</td></tr><tr><th scope="row">调制识别准确率</th><td>猜对调制类别的帧数 ÷ 测试总帧数</td></tr></tbody>
</table></div>

发送 100 个 QPSK 符号，判错 10 个，其中 8 个错一位、2 个错两位，则 SER 是 10%，BER 是 6%。相干 BPSK 有 $P_b=Q\!\left(\sqrt{\frac{2E_b}{N_0}}\right)$，Q 表示标准正态的右尾概率。相干格雷映射 QPSK 两路比特错误概率同为 p 且独立，因此 $\mathrm{SER}=1-(1-p)^2$。

QPSK 的 $2p - p^2$ 在 p 很小时才约等于 $2p$。同一初相约定下，QPSK 与 8PSK 共享部分星座点，例如初相 0° 时都包含 1。噪声下单点能提供部分线索，项目用整帧累积证据。

第 7 版 [§7.2.3、§7.5.3](../references/fan-7/#read-detection)。PDF 236 页图 7-50 画的是 QPSK 的符号判决区，237 页式 (7.5–33) 计算的是两路中至少一路判错的概率，按一个 QPSK 符号计数。

### KNN、数据划分与结果分析

KNN 在训练帧中寻找与待识别帧特征距离最近的 k 个邻居。用手册的例子，待测帧 $(0.16, 0.65)$ 离 BPSK $(0.92, 0.83)$、QPSK $(0.11, 0.73)$、8PSK $(0.15, 0.18)$ 分别约 0.781、0.094、0.470。取 $k = 1$ 时预测为 QPSK。

先给每条干净符号序列或采集记录分配组 ID，再划分训练、验证、测试集。同源的不同 SNR、重复加噪和重叠窗口沿用同一个组 ID。标准化器只用训练集拟合，验证集用来选 k，测试集用来报告结果。图表注明是一个模型扫全档 SNR，还是每档使用各自的模型。

三类均衡时，均匀随机猜测与始终猜某一类的期望准确率都是 $\frac13$。类别不均衡时，始终猜多数类的准确率等于该类的占比，可同时报告总准确率和各类召回率。若高 SNR 仍接近随机猜测水平，可依次核对无噪星座、实测 SNR、标签与帧的对应、特征分布。

混淆矩阵的对角线加总得到判对帧数。每行对角线除以该行总数得到召回率，每列对角线除以该列总数得到精确率。要解释为什么互混，可把同一批测试帧的 $(C_2,C_4)$ 散点标在图上，检查错分点的位置。

每档重新抽训练帧，回答的是训练和使用条件匹配时的表现。要评价同一个模型面对不同 SNR 的表现，需先固定训练条件和模型，再用各档独立的测试帧评估。

[做一次独立测试](#matrix)

<span id="python"></span>

### 手册里的 NumPy 实验

这段代码对三种调制各生成 300 帧，比较 −5、5、15 dB 的实测 SNR，并打印 $C_2$、$C_4$ 的均值和帧间标准差。代码在不同 SNR 重用干净帧以便观察，做分类评估时按底层帧划分。

<button type="button" id="copy-python" class="quiet-button">复制代码</button>
<p class="muted" id="copy-status" role="status"></p>

<div id="python-code">

```python
import numpy as np

rng = np.random.default_rng(2026)      # 固定随机种子，结果可复现
frame_count = 300                      # 每种调制的帧数
symbols_per_frame = 128                # 每帧符号数


def phase_features(received):
    """输入 shape=(帧数, 符号数) 的复数数组，输出 [C2, C4] 两个数组。"""
    angles = np.angle(received)        # 每个复数的角度，弧度
    return [
        np.abs(np.mean(np.exp(1j * k * angles), axis=-1))
        for k in (2, 4)                # 先把角度乘 k，再取单位向量平均的模
    ]


print(" M  设定dB  实测dB   C2均值  C4均值   C2标准差  C4标准差")
for order in (2, 4, 8):                                        # M = 2, 4, 8
    indices = rng.integers(order, size=(frame_count, symbols_per_frame))
    clean = np.exp(2j * np.pi * indices / order)               # 干净符号，单位圆上
    signal_power = np.mean(np.abs(clean) ** 2)                  # P_s，单位圆时 = 1

    for target_db in (-5, 5, 15):
        gamma = 10 ** (target_db / 10)                         # 线性 SNR
        sigma = np.sqrt(signal_power / (2 * gamma))            # 每路标准差，注意那个 2
        noise = sigma * (
            rng.standard_normal(clean.shape)
            + 1j * rng.standard_normal(clean.shape)
        )
        received = clean + noise
        noise_power = np.mean(np.abs(received - clean) ** 2)    # 实测噪声功率
        measured_db = 10 * np.log10(signal_power / noise_power)
        c2, c4 = phase_features(received)
        print(
            f"{order:2d} {target_db:7.1f} {measured_db:7.2f}"
            f" {c2.mean():8.3f} {c4.mean():8.3f}"
            f" {c2.std():9.3f} {c4.std():9.3f}"
        )
```

</div>

1. 打印 noise.real.var() 和 noise.imag.var()，与 $\sigma^2$ 比较。去掉 σ 公式分母的 2，观察实测 SNR 下降约 3.01 dB。
2. 用 `received *= np.exp(1j * np.pi / 7)` 旋转整个接收数组，检查 $C_2$、$C_4$ 的数值。
3. 把帧长分别设为 16 和 256，比较每档的 c2.std()、c4.std()。若符号率为 1,000 符号/秒，观测时间分别是 16 和 256 毫秒。

固定种子的示例中，−5 dB 的 BPSK 仍得到 $C_2$ 均值约 0.156，QPSK、8PSK 约 0.08。均值能提示差异，再结合帧间波动才能判断区分难度。15 dB 下 QPSK 的 $C_4$ 均值约 0.881，主要反映噪声扰动。在无噪 QPSK 中，$C_4$ 对任意非空帧等于 1。

### 扩展阅读 · QAM、匹配滤波和同步

**16QAM。** I 和 Q 各取 $\pm 1$、$\pm 3$，均匀选择时总平均能量为 10，除以 $\sqrt{10}$ 可归一化。它的星座有多种半径，幅度可带来额外的区分信息。

**匹配滤波。** 对持续 $T_s$ 的模板 $p(t)$，取 $h(t)=p^*(T_s-t)$，在 $T_s$ 时抽样等于把接收波形与模板做相关。

**同步。** 固定相位误差带来整帧旋转，频偏 $\Delta f$ 使第 i 个符号的附加旋转为 $2\pi\Delta f\,iT_s$，符号定时误差则让抽样时刻偏移。

[查第 7 版扩展章节](../references/fan-7/#read-extensions)

<section class="section" id="classification" aria-labelledby="classification-title">
      <div class="section-head">
        <div><h2 id="classification-title">用特征识别一帧</h2></div>
        <p>手册里的三个训练帧各代表一类。移动待识别帧，观察哪个训练帧离它最近。</p>
      </div>
      <div class="paper matrix-card knn-card">
        <figure>
          <div class="knn-plane" id="knn-plane" role="img" aria-describedby="knn-caption">
            <span class="knn-y" aria-hidden="true">$C_4$</span><span class="knn-x" aria-hidden="true">$C_2$</span>
            <div class="knn-grid" aria-hidden="true">
              <span class="knn-point knn-bpsk" style="--x:92%;--y:83%"></span>
              <span class="knn-point knn-qpsk" style="--x:11%;--y:73%"></span>
              <span class="knn-point knn-8psk" style="--x:15%;--y:18%"></span>
              <span class="knn-point knn-query" id="knn-query" style="--x:16%;--y:65%"></span>
            </div>
          </div>
          <figcaption class="knn-legend" id="knn-caption">
            <span><i class="knn-bpsk" aria-hidden="true"></i>BPSK</span>
            <span><i class="knn-qpsk" aria-hidden="true"></i>QPSK</span>
            <span><i class="knn-8psk" aria-hidden="true"></i>8PSK</span>
            <span><i class="knn-query" aria-hidden="true"></i>待识别帧</span>
          </figcaption>
        </figure>
        <div class="knn-controls">
          <div class="mini-heading"><h3>最近邻预测</h3><output id="knn-prediction" class="mono">QPSK</output></div>
          <div class="field-title"><label for="knn-c2">待识别帧 $C_2$</label><output id="knn-value-c2" for="knn-c2">0.160</output></div>
          <input type="range" id="knn-c2" min="0" max="1" step="0.001" value="0.16">
          <div class="field-title"><label for="knn-c4">待识别帧 $C_4$</label><output id="knn-value-c4" for="knn-c4">0.650</output></div>
          <input type="range" id="knn-c4" min="0" max="1" step="0.001" value="0.65">
          <dl class="knn-distances" aria-label="到三个训练帧的距离">
            <div><dt>BPSK</dt><dd id="knn-distance-0">0.781</dd></div>
            <div><dt>QPSK</dt><dd id="knn-distance-1">0.094</dd></div>
            <div><dt>8PSK</dt><dd id="knn-distance-2">0.470</dd></div>
          </dl>
          <button class="quiet-button" id="knn-use-frame" type="button">使用实验台当前帧</button>
        </div>
      </div>
    </section>

<section class="section" id="matrix" aria-labelledby="matrix-title">
      <div class="section-head">
        <div><h2 id="matrix-title">读懂混淆矩阵</h2></div>
        <p>可以先读手册的例表，再用同一批测试帧对照真实仿真的矩阵与散点。</p>
      </div>
      <div class="matrix-tools">
        <button class="button button-primary" id="evaluate-matrix" type="button">按实验台参数评估</button>
        <button class="quiet-button" id="example-matrix" type="button">显示手册例表</button>
        <a class="text-link" href="#distribution">查看测试帧散点</a>
      </div>
      <p class="matrix-context muted" id="matrix-context" role="status">当前显示教学例表。仿真评估使用 1-NN，每类各生成 30 个训练帧和 60 个独立测试帧。</p>
      <div class="paper matrix-card">
        <div class="table-wrap">
          <table class="data-table heatmap">
            <caption id="matrix-caption">教学示例 · 每类 100 帧</caption>
            <thead><tr><th scope="col">真实 ＼ 预测</th><th scope="col">BPSK</th><th scope="col">QPSK</th><th scope="col">8PSK</th></tr></thead>
            <tbody id="matrix-body"></tbody>
          </table>
        </div>
        <div class="matrix-readout">
          <span class="matrix-accuracy"><strong id="matrix-accuracy">80.3%</strong><span>总识别准确率</span></span>
          <p id="matrix-detail" aria-live="polite">真实 8PSK 被判成 QPSK，共 21 帧，占真实 8PSK 帧的 21%。</p>
          <p class="muted" id="matrix-total">准确率是对角线之和 241 除以总帧数 300。</p>
          <a class="text-link" href="../topics/modulation/error-rate/">通学 · 从最小距离推导 BER 和 SER</a>
        </div>
      </div>
    </section>

<section class="section" id="quiz" aria-labelledby="quiz-title">
      <div class="section-head">
        <div><h2 id="quiz-title">八道自测</h2></div>
        <p>每题提交后会显示思路。可以重新选择再提交。</p>
      </div>
      <div class="paper quiz-card">
        <div class="quiz-head">
          <div class="quiz-progress"><label for="quiz-progress" id="quiz-status">已答对 0 / 8</label><progress id="quiz-progress" max="8" value="0"></progress></div>
          <button class="quiet-button" type="button" id="reset-quiz">重新作答</button>
        </div>
        <div id="quiz-questions"></div>
      </div>
    </section>
