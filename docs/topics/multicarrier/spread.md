---
title: "直扩、跳频及受干扰时的接收"
description: "扩频用更宽频带换取处理增益、抗某些干扰和多用户复用能力，关键是接收侧能否同步解扩。"
lesson: "spread"
---

# 直扩、跳频及受干扰时的接收

扩频用更宽频带换取处理增益、抗某些干扰和多用户复用能力，关键是接收侧能否同步解扩。

## DSSS 调制与解扩

数据乘高速 $\pm 1$ 码片；同步接收把相同序列再乘一次并对符号积分，所需信号相干累加，部分窄带干扰被展宽。处理增益常用码片率/数据率估算。

## AWGN、脉冲与窄带干扰

在纯 AWGN 中固定 $E_b/N_0$ 时，直扩本身不会自动改善理想 BER。脉冲干扰要看时间占空比与能量；窄带干扰可先估频做陷波，再权衡有用信号损失。

## FHSS

按序列选载频。慢跳时一跳可容多个符号，快跳时一符号可跨多跳并合并。常配非相干 FSK，解跳后按干扰条件选择合并度量。

## 部分频带干扰与 FH-CDMA

错误率可按当前跳落在被干扰频带或未干扰频带分条件平均。用户跳序列若同频同时间重合会碰撞，纠错与交织可分散突发错。

## 其他扩频与同步

时间跳频及混合 DS/FH 用不同的维度分散能量。捕获对齐到近一个码片并估频，再跟踪细时延；同步误差直接损失相关增益。

## 自测

扩频后每比特 32 个码片，简单速率比的处理增益是多少 dB？

<details class="exercise">
<summary>查看解答</summary>

约 $10\log_{10}32=15.05\,\mathrm{dB}$；对实际干扰的提升还取决于波形与接收处理。

</details>

## 教材对读

- [《通信原理》第 6 版 §12.3 扩展频谱通信](../../../references/fan-6/#section-12-3) · PDF 第 407 页
- [Digital Communications, 5th ed. §12.1 Model of Spread Spectrum Digital Communication System](../../../references/proakis/#section-12-1) · PDF 第 782 页
- [Digital Communications, 5th ed. §12.2 Direct Sequence Spread Spectrum Signals](../../../references/proakis/#section-12-2) · PDF 第 784 页
- [Digital Communications, 5th ed. §12.3 Frequency-Hopped Spread Spectrum Signals](../../../references/proakis/#section-12-3) · PDF 第 821 页
- [Digital Communications, 5th ed. §12.4 Other Types of Spread Spectrum Signals](../../../references/proakis/#section-12-4) · PDF 第 833 页
