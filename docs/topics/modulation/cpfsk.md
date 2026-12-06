---
title: "FSK、连续相位调制、MSK 与 GMSK"
description: "传统 FSK 为符号挑选频率，连续相位 FSK 还要让相位跨符号边界接得上。"
lesson: "cpfsk"
---

# FSK、连续相位调制、MSK 与 GMSK

传统 FSK 为符号挑选频率，连续相位 FSK 还要让相位跨符号边界接得上。

## 二进制和多进制 FSK

每个符号选择一个频率，用一组相关器分离。复指数在整符号窗内正交通常对应整数倍 1/T 的频率间隔；实的相干正弦信号在特定初相和载频条件下可用更小间隔。比较最小间隔时必须说明信号模型。

## CPFSK 的相位记忆

频率是相位导数。频率改变时仍继承上一符号的结束相位，不能把每段波形独立从同一初相开始。用调制指数 h 和相位状态写成网格。

## CPM 的相位脉冲

相位可写 $\phi(t)=2\pi h\sum_k a_k q(t-kT)$。q 是频率脉冲的积分，常归一到 1/2。持续多个符号的脉冲增加记忆并改善频谱；有理 h 可导出有限相位状态。

## MSK

二进制全响应 CPFSK，$h=1/2$，频偏两点相距 $\frac{1}{2T}$。可等效为半正弦脉冲成形的偏移 QPSK，I、Q 两路错开一个比特间隔，兼顾连续相位与恒包络。

## MSK 性能与 GMSK

按相干匹配接收分析时，MSK 的理想 AWGN BER 与相干 BPSK 相同。高斯预滤波的 GMSK 用 BT 参数控制平滑，BT 更小一般频谱更集中，同时记忆更长，需相应接收结构。

## 自测

MSK 的 T 为 1 ms。两个频率之间相差多少？

<details class="exercise">
<summary>查看解答</summary>

相距 $\frac{1}{2T}=500\,\mathrm{Hz}$，中心两侧各偏移 250 Hz。

</details>

## 教材对读

- [《通信原理》第 6 版 §7.1.2 二进制频移键控](../../../references/fan-6/#section-7-1-2) · PDF 第 198 页
- [《通信原理》第 6 版 §7.4.2 多进制频移键控](../../../references/fan-6/#section-7-4-2) · PDF 第 229 页
- [《通信原理》第 6 版 §8.2 最小频移键控和高斯最小频移键控](../../../references/fan-6/#section-8-2) · PDF 第 255 页
- [Digital Communications, 5th ed. §3.3 Signaling Schemes with Memory](../../../references/proakis/#section-3-3) · PDF 第 133 页
