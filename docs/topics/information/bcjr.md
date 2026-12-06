---
title: "BCJR、因子图与软信息"
description: "若问题是每个比特后验概率，网格上要对所有符合假设的路径求和。"
lesson: "bcjr"
---

# BCJR、因子图与软信息

若问题是每个比特后验概率，网格上要对所有符合假设的路径求和。

## LLR

对二元 b 可定义 $L=\ln\!\frac{P(b=1\mid r)}{P(b=0\mid r)}$，符号给偏好，绝对值给置信；也有反号约定，编码和译码互连时先对齐。

## BCJR 前向后向

α 为过去观测和当前状态的联合权重，β 为给定状态以后续观测为条件的权重，γ 是分支输入先验乘观测似然。求某个比特的后验时对对应分支的 α γ β 求和。

## 对数域

长块概率会连乘变小，用归一化或 log-sum-exp 保持数值稳定。max-log 用最大值近似和的对数，需要权衡精度。

## Tanner 图与因子图

变量节点是位或状态，因子节点定义校验或似然因子。无环图上 sum-product 求精确边缘概率；含环时通常迭代，收敛与精确性受图结构和消息调度影响。

## 消息与外信息

变量到因子乘除目标外的消息，因子到变量按局部约束求和其他变量。迭代译码传外信息，避免把接收先验原样送回造成重复计数。

## 为什么后验与最佳路径会分歧

若支持比特 1 的两条路径权重各 0.3，支持 0 的最佳路径权重 0.4，最可能单路径给 0，边缘概率比较却给 1。前向后向算法把这些权重合起来。

## 自测

某个比特的后验 1 与 0 概率比为 3，采用“1 对 0”LLR 时是什么？

<details class="exercise">
<summary>查看解答</summary>

ln3，正号说明倾向 1。

</details>

## 教材对读

- [Digital Communications, 5th ed. §8.8 Maximum a Posteriori Decoding of Convolutional Codes — The BCJR Algorithm](../../../references/proakis/#section-8-8) · PDF 第 560 页
- [Digital Communications, 5th ed. §8.10 Factor Graphs and the Sum-Product Algorithm](../../../references/proakis/#section-8-10) · PDF 第 577 页
