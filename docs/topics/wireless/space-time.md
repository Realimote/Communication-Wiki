---
title: "空间复用、空时码与分集增益"
description: "同样的天线既能送更多独立数据，也能为同一数据提供冗余观测。目标不同时需选择不同结构。"
lesson: "space-time"
---

# 空间复用、空时码与分集增益

同样的天线既能送更多独立数据，也能为同一数据提供冗余观测。目标不同时需选择不同结构。

## 正交扩频与多码传输

可把不同数据展开到多条正交码，再与发射阵列组合。在同步、理想信道中正交码便于分离；多径/天线耦合后检测要考虑空间和码间干扰。

## 复用增益与分集增益

复用关注高 SNR 下速率随 $\log\mathrm{SNR}$ 的增长，分集关注错误随 SNR 的衰减阶数。固定速率的分集策略与尽量增加并发流的策略目标不同。

## 时域编码与 BICM

SISO 时间编码需靠交织跨独立状态才有时间分集；MIMO 可在流、天线和时隙间交织。软检测器输出各位可靠度，外层码修正其错误。

## 空时块码

Alamouti 用两个时隙以共轭和符号翻转发送两个复符号。在两时隙信道近似相同条件下，接收合并可分离符号并提供发射分集。

## 成对误差与网格空时码

两个码字差矩阵的秩决定独立衰落下的分集阶数，非零特征值乘积关系到高 SNR 编码增益。网格空时码累加多天线分支度量；可与 Turbo 或外码串接。

## 自测

Alamouti 的两时隙之间信道若明显改变，哪一步会失去理想效果？

<details class="exercise">
<summary>查看解答</summary>

用同一个信道系数做正交消项不再准确，符号之间可能残留干扰。

</details>

## 教材对读

- [Digital Communications, 5th ed. §15.3 Spread Spectrum Signals and Multicode Transmission](../../../references/proakis/#section-15-3) · PDF 第 1011 页
- [Digital Communications, 5th ed. §15.4 Coding for MIMO Channels](../../../references/proakis/#section-15-4) · PDF 第 1020 页
