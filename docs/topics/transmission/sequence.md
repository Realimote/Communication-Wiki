---
title: "网格、ISI 序列检测和 CPM 接收"
description: "当一个输出依赖多个输入，状态记录尚会影响未来的过去。比逐符号判决更全面的做法是比较整条可能路径。"
lesson: "sequence"
---

# 网格、ISI 序列检测和 CPM 接收

当一个输出依赖多个输入，状态记录尚会影响未来的过去。比逐符号判决更全面的做法是比较整条可能路径。

## 状态与路径度量

有 L 个旧符号参与的离散 ISI 模型一般有 $M^L$ 个状态，状态转移由新符号决定。为每条分支计算在该假设下的输出和代价，每条路径对应一个符号序列。

## 匹配滤波与白化模型

接收波形先投影为充分统计量，匹配滤波抽样噪声可能有色。谱因子化可构造白噪声等效模型，此时路径度量为各时刻的平方误差和。

## MLSE 与 Viterbi

对每个状态比较进入该状态的候选路径，只留累计度量最佳的一条。最终回溯到序列，利用网格共享避免完整枚举。有限回溯和未知初末态需要显式选取。

## 性能与复杂度

ISI 信道上用错误事件在输出波形的欧氏距离衡量性能。降复杂度可削减状态、反馈部分记忆或保留若干候选，代价是可能丢掉真正的 ML 路径。

## CPM 接收

CPM 的相位状态与脉冲记忆决定网格，支路匹配相关给度量。精确 MLSE 可比较整条相位路径，减少状态或采用简化分解形成次优接收。

## 自测

二进制传输、信道记忆 $L=2$ 时，完整网格通常有几个状态？

<details class="exercise">
<summary>查看解答</summary>

$2^2=4$，记录最近两个输入符号。

</details>

## 教材对读

- [Digital Communications, 5th ed. §4.8 Detection of Signaling Schemes with Memory](../../../references/proakis/#section-4-8) · PDF 第 261 页
- [Digital Communications, 5th ed. §4.9 Optimum Receiver for CPM Signals](../../../references/proakis/#section-4-9) · PDF 第 265 页
- [Digital Communications, 5th ed. §9.3 Optimum Receiver for Channels with ISI and AWGN](../../../references/proakis/#section-9-3) · PDF 第 642 页
- [Digital Communications, 5th ed. §9.6 Reduced Complexity ML Detectors](../../../references/proakis/#section-9-6) · PDF 第 688 页
