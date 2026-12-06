---
title: "正交序列、Walsh、m 序列与相关"
description: "码片序列的用途由相关性决定。同步码的自相关需要尖峰，多用户码还要看互相关。"
lesson: "pn"
---

# 正交序列、Walsh、m 序列与相关

码片序列的用途由相关性决定。同步码的自相关需要尖峰，多用户码还要看互相关。

## Hadamard 与 Walsh

用块递推 $H_{2n}=\begin{bmatrix}H_n&H_n\\H_n&-H_n\end{bmatrix}$ 构成 $\pm 1$ 正交行，Walsh 可按符号变化次数排序。对齐后不同正交码内积为零，错位或多径后需重新计算。

## LFSR 与本原多项式

反馈由二元域异或实现。m 阶本原反馈从非零初态可遍历 $2^m-1$ 个状态，全零会锁死。画前几步寄存器或用周期验证多项式。

## m 序列特性

一个周期中 1 比 0 多一位；游程数量有规律。映成 $\pm 1$ 后周期自相关在 0 延时为 1，其他延时为 $-\frac{1}{2^m-1}$，便于同步与测量。

## Gold、Kasami 和码族

选择序列族时同时看数量与互相关峰。Gold 常将优选 m 序列及其移位相加得到较大码族；Kasami 在特定长度下给另一种互相关折中。

## 扩展应用

扰码改善长连码的频谱/时钟特性；用 PN 相关峰测时延、测信道冲激响应、同步捕获或做伪随机测试图样。伪随机序列可重现，不应当作密码学随机数。

## 自测

5 阶本原 LFSR，采用非零初态，周期是多少？

<details class="exercise">
<summary>查看解答</summary>

$2^5-1=31$ 个码片。

</details>

## 教材对读

- [《通信原理》第 6 版 §12.1 正交编码](../../../references/fan-6/#section-12-1) · PDF 第 388 页
- [《通信原理》第 6 版 §12.2 伪随机序列](../../../references/fan-6/#section-12-2) · PDF 第 393 页
- [《通信原理》第 6 版 §12.4 伪随机序列的其他应用](../../../references/fan-6/#section-12-4) · PDF 第 410 页
- [Digital Communications, 5th ed. §12.2–5 Generation of PN Sequences](../../../references/proakis/#section-12-2-5) · PDF 第 815 页
- [Digital Communications, 5th ed. §15.3–1 Orthogonal Spreading Sequences](../../../references/proakis/#section-15-3-1) · PDF 第 1011 页
