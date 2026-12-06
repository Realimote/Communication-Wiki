---
title: "TCM 与带宽受限编码调制"
description: "把编码和星座选择联合设计。固定符号率下给星座增加位，并把冗余用于增大路径间的欧氏距离。"
lesson: "coded-modulation"
---

# TCM 与带宽受限编码调制

把编码和星座选择联合设计。固定符号率下给星座增加位，并把冗余用于增大路径间的欧氏距离。

## 集合分割

先把星座递归分组，使同组内最小欧氏距离增大；较重要的分组索引用卷积约束保护，其他信息可在分组内部选点。

## 网格信号生成与解调

编码状态和输入映射到允许的星座点。接收机以信道条件下的欧氏度量做网格 Viterbi；比孤立比较某个符号的判决更能利用码约束。

## TCM 与格

用格/陪集思想表述多维星座及子集距离。码的自由欧氏距离影响高 SNR 性能，选映射时同时考虑走不同路径后何时重新汇合。

## Turbo 编码调制

分量网格、软信息和更大星座联合工作，外信息计算须按星座标号与信道概率。比较时固定净比特率、符号率和 $E_b/N_0$，防止把增加带宽当编码增益。

## 自测

TCM 常扩展星座。为什么仍能维持相同符号率？

<details class="exercise">
<summary>查看解答</summary>

增加的星座索引位用于冗余约束，净信息位数和每秒符号数可保持原设计。

</details>

## 教材对读

- [《通信原理》第 6 版 §11.10 网格编码调制](../../../references/fan-6/#section-11-10) · PDF 第 379 页
- [Digital Communications, 5th ed. §8.12 Coding for Bandwidth-Constrained Channels — Trellis Coded Modulation](../../../references/proakis/#section-8-12) · PDF 第 590 页
