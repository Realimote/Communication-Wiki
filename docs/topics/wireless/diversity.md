---
title: "分集、最大比合并和 RAKE"
description: "分集不是简单提高平均接收功率，而是减少多个观测同时深衰落的机会。"
lesson: "diversity"
---

# 分集、最大比合并和 RAKE

分集不是简单提高平均接收功率，而是减少多个观测同时深衰落的机会。

## 分集合并

选择合并取最可靠分支，等增益合并对齐相位，最大比合并对已知支路按 $h^*$ 与噪声方差倒数加权。独立支路时合并 SNR 为支路 SNR 之和。

## 二进制、MPSK 与正交候选

在给定增益下使用相应相干或非相干度量，再对衰落统计平均。不同支路相位信息是否可获知，会改变最优合并规则及误差率。

## 抽头延迟模型

频率选择性信道写作多条离散延迟支路；信号带宽足够大才可分辨近邻路径。为不同路径设相关器，选择的抽头应覆盖主要能量。

## RAKE

每个指头对齐路径时延并估相位，按可靠度合并可分辨的回波。如路径间相关或 ISI 不可忽略，还需白化、接收滤波与序列检测。

## 接收性能与附录

平均性能取决于增益的分布及相关，独立 L 分支常获得 L 阶分集。自适应相位接收可先求相位差分布或特征函数，再在错误扇区积分，区分 Rayleigh、Rice 与时不变情形。

## 自测

两条支路瞬时 SNR 分别为 0 dB 和 3 dB，理想 MRC 后是多少？

<details class="exercise">
<summary>查看解答</summary>

先变线性，约为 $1+2=3$，再换回约 4.77 dB。

</details>

## 教材对读

- [Digital Communications, 5th ed. §13.4 Diversity Techniques for Fading Multipath Channels](../../../references/proakis/#section-13-4) · PDF 第 869 页
- [Digital Communications, 5th ed. §13.5 Signaling over a Frequency-Selective, Slowly Fading Channel: The RAKE Demodulator](../../../references/proakis/#section-13-5) · PDF 第 888 页
- [Digital Communications, 5th ed. 附录 C Error Probabilities for Adaptive Reception of M-Phase Signals](../../../references/proakis/#section-c) · PDF 第 1115 页
