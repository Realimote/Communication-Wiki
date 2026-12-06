---
title: "采样定理、混叠与理想重建"
description: "采样保留等间隔的时刻。频谱副本能分开时，全部样本足以还原理想带限波形。"
lesson: "prep-sampling-theorem"
---

# 采样定理、混叠与理想重建

采样保留等间隔的时刻。频谱副本能分开时，全部样本足以还原理想带限波形。

## 这节课用到

- [带宽、截止频率与占用频谱](../bandwidth/)
- [冲激函数 δ 与冲激列](../impulse/)

## 从样本看频谱

采样间隔 $T_s$ 秒，采样率 $f_s=\frac{1}{T_s}$。连续信号与冲激列相乘。冲激列在频域也是等间隔的冲激列，权重为 $f_s$。相乘对应频域卷积，于是原频谱以 $f_s$ 为间距向左右复制。

$$
\begin{aligned}
X_s(f) &= f_s \sum_k X(f-kf_s) \\
&\text{信号限于 } [-B,B] \text{ 且 } f_s>2B \text{ 时，副本有间隔}
\end{aligned}
$$

## 亲手核对 3 kHz 怎么变成 2 kHz

$f_s=5\,\mathrm{kHz}$ 时，3 kHz 和 2 kHz 的余弦在样点相同，因为 $\frac35=1-\frac25$，余弦对符号反转和整圈平移都不变。两条波形在样点之间不同，单凭样本无法确定来源。调节下方实验的采样率，看折叠后的频率如何变化。

## 理想重建和实际做法

副本分开时，用通带增益 $T_s$ 的理想低通保留中间副本，可还原原谱。等价的时域写法是把各样点的 sinc 插值相加。实际 ADC 前留抗混叠滤波器的过渡带。教学和工程通常取严格大于 $2B$，等号处若有刚好在 B 的谱线，某些相位可能采不到，例如正弦每次都采到零。采样后再量化才会把幅度限制到有限级。

$$
x(t) = \sum_n x(nT_s)\operatorname{sinc}\!\left(\frac{t-nT_s}{T_s}\right) \quad \text{（理想带限重建）}
$$

## 改变采样率，观察混叠

<div data-sampling class="sampling-demo">
  <label>采样率 <input type="range" min="4000" max="10000" step="250" value="5000"></label>
  <p role="status">5 kHz · 折叠到 2 kHz，两条余弦在所有采样点重合。</p>
  <canvas width="900" height="280" role="img" aria-label="在 0 到 2 毫秒内采样 3 kHz 余弦">采样结果见上方文字。</canvas>
  <div class="sampling-scale"><span>0</span><span>0.5</span><span>1</span><span>1.5</span><span>2 ms</span></div>
  <p class="sampling-legend">绿实线是 3 kHz 原始波形，棕虚线是折叠波形，圆点是采样值。</p>
</div>

## 自测

要保留 0–4 kHz 的声音，7 kHz 和 10 kHz 哪个采样率满足理想低通采样条件？

<details class="exercise">
<summary>查看解答</summary>

10 kHz 大于 8 kHz。7 kHz 时 4 kHz 的余弦会折到 3 kHz。实际还需检查抗混叠滤波器的过渡带。

</details>

## 在通信原理中用到

- [抽样与模拟脉冲调制](../../../topics/analog/sampling/) · 从低通采样深入带通采样与脉冲调制
- [量化、PCM 与电话编码](../../../topics/analog/quantization/) · 把采样和幅度量化接成 PCM 链路
- [数字基带、Nyquist 准则与眼图](../../../topics/transmission/baseband/) · 区分波形采样与符号抽样的 Nyquist 条件
