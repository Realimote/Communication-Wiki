---
title: "多径衰落、时延扩展和多普勒"
description: "把反射路径表示成不同到达时延、增益与相位。时延维决定频率选择性，随时间变化决定多普勒扩展。"
lesson: "fading-models"
---

# 多径衰落、时延扩展和多普勒

把反射路径表示成不同到达时延、增益与相位。时延维决定频率选择性，随时间变化决定多普勒扩展。

## 相关先修知识

- [随机过程与广义平稳](../../../prep/probability/stationarity/) · 从相关随时差的衰减理解相干时间

## 时变脉冲响应

$h(t,\tau)$ 按τ表示路径时延、按t表示随时间变化的系数。功率时延谱描述各时延的平均功率；其频域对应信道频率相关性。

## 相关函数与散射函数

WSSUS 假设统计随时间平移不变且不同延迟的散射不相关。对时间相关做傅里叶变换得 Doppler 谱，散射函数联合刻画时延与 Doppler。

## 平坦/选择性与快/慢

相干带宽与时延扩展大致成反比，信号远窄于相干带宽时可视平坦。相干时间与 Doppler 扩展大致成反比，比较符号/块长可判断信道是否快速变化；两个分类维度可以独立。

## Rayleigh、Rice 与大尺度

大量散射且无支配路径时，复增益可为零均值高斯，包络 Rayleigh。有直达分量时可用 Rice，K 值是直达与散射功率比；慢变化的遮挡常另用对数正态描述。

## 平坦慢衰落接收

在给定增益 h 时，等效瞬时 SNR 为 $|h|^2\gamma$，理想相干平均误码率需对 $|h|^2$ 取期望。某次深衰落会主导平均错误，因此只代入平均 SNR 会失真。

## 自测

窄带信号能否同时遇到快速和平坦衰落？

<details class="exercise">
<summary>查看解答</summary>

可以。平坦取决于信号带宽相对相干带宽；快慢取决于信号时间尺度与相干时间。

</details>

## 教材对读

- [Digital Communications, 5th ed. §13.1 Characterization of Fading Multipath Channels](../../../references/proakis/#section-13-1) · PDF 第 850 页
- [Digital Communications, 5th ed. §13.2 The Effect of Signal Characteristics on the Choice of a Channel Model](../../../references/proakis/#section-13-2) · PDF 第 863 页
- [Digital Communications, 5th ed. §13.3 Frequency-Nonselective, Slowly Fading Channel](../../../references/proakis/#section-13-3) · PDF 第 865 页
