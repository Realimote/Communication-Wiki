---
title: "Turbo、LDPC 与迭代收敛"
description: "两类码都靠软消息在图上循环改善判决。看 SNR–BER 曲线时，要区分迭代带来的瀑布区和高 SNR 误码平台。"
lesson: "turbo-ldpc"
---

# Turbo、LDPC 与迭代收敛

两类码都靠软消息在图上循环改善判决。看 SNR–BER 曲线时，要区分迭代带来的瀑布区和高 SNR 误码平台。

## Turbo 编码

通常并行串接递归系统卷积码，由交织器把同一信息打乱供另一分量编码。译码器各自做软输入软输出，交换外信息，再用交织/反交织对应原位置。

## 性能界与 EXIT

交织长度和距离谱影响误码平台，迭代次数影响接近阈值的收敛。EXIT 图以输入、输出互信息绘制两分量曲线，有开口通道时通常较易迭代提升。

## LDPC 图

稀疏的 H 中，列是变量、行是校验，1 表示边。正则与非正则的边度分布不同，会影响阈值和实现并行性。短环及 trapping sets 可能造成误码平台。

## 校验消息和停止条件

sum-product 校验更新利用奇偶约束，常借助 tanh/atanh 或 min-sum 近似。每次判决后可测试 $H\hat c^\mathsf{T}$ 是否为零，再结合迭代上限停止。

## 奇偶约束与可靠性

若 $b_1\oplus b_2\oplus b_3=0$，前两位几乎确定为 1、0，校验向 $b_3$ 发送强烈偏向 1 的信息。若其中一位近似均匀，校验的外信息也变弱。

## 自测

为什么一个合法码字通过 $H\hat c^{\mathsf T}=0$ 还不代表原消息一定正确？

<details class="exercise">
<summary>查看解答</summary>

译码器可能落入另一个合法码字。校验通过只证明满足约束。

</details>

## 教材对读

- [《通信原理》第 6 版 §11.8 Turbo 码](../../../references/fan-6/#section-11-8) · PDF 第 375 页
- [《通信原理》第 6 版 §11.9 低密度奇偶校验码](../../../references/fan-6/#section-11-9) · PDF 第 378 页
- [Digital Communications, 5th ed. §8.9 Turbo Codes and Iterative Decoding](../../../references/proakis/#section-8-9) · PDF 第 567 页
- [Digital Communications, 5th ed. §8.11 Low Density Parity Check Codes](../../../references/proakis/#section-8-11) · PDF 第 587 页
