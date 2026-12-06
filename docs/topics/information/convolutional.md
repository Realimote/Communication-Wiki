---
title: "卷积编码、Viterbi 与删余"
description: "卷积编码的输出取决于当前输入和寄存器状态。同一网格既能描述编码，也能承载译码算法。"
lesson: "convolutional"
---

# 卷积编码、Viterbi 与删余

卷积编码的输出取决于当前输入和寄存器状态。同一网格既能描述编码，也能承载译码算法。

## 移位寄存器与生成多项式

抽头选择对应 $\mathrm{GF}(2)$ 多项式。系统码直接输出信息，递归码有反馈。树展示所有输入，状态图展示转移，网格沿时间展开，方便累加度量。

## 距离谱与传递函数

按分支输出重量、信息重量标幺并汇总离开/回到零状态的路径，得到传递函数。自由距离是非零错误事件的最小输出重量，结合距离谱评估误差界。

## 逆编码与灾难性码

若有限输出错误可能对应无限长输入错误，则结构是灾难性的。可检查生成多项式公因子与状态图的零重量环，对递归系统码分析时要包含反馈。

## Viterbi

软判决的分支度量来自对数似然，硬判决用 Hamming 距离。对每个到达状态保留最佳幸存路径并回溯，求整体最可能码序列；与逐比特 MAP 目标不同。

## 删余和速率兼容

周期省发部分编码比特提高码率，译码端把未传位置作零信息或擦除；兼容母码让较低速率的额外冗余可逐次补发。

## 其他与实现

顺序译码在路径可靠时可显著降平均开销，但时延变化；可结合有限回溯、终止或咬尾。非二元 dual-k 编码可在更高阶信号或串接结构中使用。

## 手推一条网格分支

速率 $\frac12$，$g_1=1+D+D^2$、$g_2=1+D^2$。当前输入 1 且旧两位为 0 时，分支输出 $(1,1)$，新状态 $(1,0)$。把四个旧状态和两个输入全列出即可重建网格。

## 自测

母码每输入 1 位输出 2 位；每 4 位母码输出中只发 3 位，码率变成多少？

<details class="exercise">
<summary>查看解答</summary>

对应输入 2 位，实际发送 3 位，码率 $\frac23$。

</details>

## 教材对读

- [《通信原理》第 6 版 §11.7 卷积码](../../../references/fan-6/#section-11-7) · PDF 第 363 页
- [Digital Communications, 5th ed. §8.1 The Structure of Convolutional Codes](../../../references/proakis/#section-8-1) · PDF 第 510 页
- [Digital Communications, 5th ed. §8.2 Decoding of Convolutional Codes](../../../references/proakis/#section-8-2) · PDF 第 529 页
- [Digital Communications, 5th ed. §8.3 Distance Properties of Binary Convolutional Codes](../../../references/proakis/#section-8-3) · PDF 第 535 页
- [Digital Communications, 5th ed. §8.4 Punctured Convolutional Codes](../../../references/proakis/#section-8-4) · PDF 第 535 页
- [Digital Communications, 5th ed. §8.5 Other Decoding Algorithms for Convolutional Codes](../../../references/proakis/#section-8-5) · PDF 第 544 页
- [Digital Communications, 5th ed. §8.6 Practical Considerations in the Application of Convolutional Codes](../../../references/proakis/#section-8-6) · PDF 第 551 页
- [Digital Communications, 5th ed. §8.7 Nonbinary Dual-k Codes and Concatenated Codes](../../../references/proakis/#section-8-7) · PDF 第 556 页
