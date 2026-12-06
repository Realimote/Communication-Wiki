---
title: "线性均衡、DFE 与 Turbo 均衡"
description: "均衡是在有限长度与噪声约束下抵消多径失真。达到零串扰的解有时反而会放大噪声。"
lesson: "equalization"
---

# 线性均衡、DFE 与 Turbo 均衡

均衡是在有限长度与噪声约束下抵消多径失真。达到零串扰的解有时反而会放大噪声。

## 相关先修知识

- [线性时不变系统与冲激响应](../../../prep/signals/lti/) · 理解均衡器如何补偿信道
- [频率响应的幅度与相位](../../../prep/signals/frequency-response/) · 解释频率衰减和均衡放大噪声

## 线性抽头与峰值失真

设置主抽头的位置和延时，尽量压低其他抽头的绝对和。ZF 理想上倒置信道频响；遇深零点或近零时，噪声会被一起放大。

## MMSE

令代价 $\mathbb{E}[|d-w^\mathrm{H}x|^2]$ 最小，得到 $R_{xx}w=p_{xd}$。频域中由 $H^*$ 除以 $|H|^2$+噪声与信号 PSD 比构成典型解，允许残余 ISI 换取更低总误差。

## 分数间隔与通带等效

每符号采多点均衡可减小对定时相位和采样混叠的敏感度。通带均衡与复基带处理需按同一信道等效关系比较；有限 tap 长度与训练序列影响结果。

## 判决反馈 DFE

前馈控制前游 ISI，反馈扣除过去已判符号造成的后游 ISI。理想已判正确时避免对后游干扰做噪声放大；过去判错会传播。

## 预测 DFE 与发端预编码

利用噪声或误差的预测结构降低残余量。Tomlinson–Harashima 把反馈移到发端，用模运算控制幅度，接收端也要按相容模规则恢复。

## Turbo 均衡

均衡器与译码器迭代交换外信息，先从本模块输出中去掉传入先验的贡献，以避免重复计数；交织帮助弱化消息相关。

## 一个频点的 ZF 与 MMSE

取 $y=0.1x+n$，$\mathbb{E}[|x|^2]=1$、$\mathbb{E}[|n|^2]=0.01$。ZF 乘 10，噪声功率变成 1。MMSE 乘 $\frac{0.1}{0.1^2+0.01}=5$，保留一半信号幅值以降低总均方误差。

## 自测

信道有深频谱凹口，为什么有限 SNR 下常优先试 MMSE？

<details class="exercise">
<summary>查看解答</summary>

ZF 会把凹口处噪声按倒数放大。MMSE 比较残余 ISI 与噪声，折中总误差。

</details>

## 教材对读

- [《通信原理》第 6 版 §6.7.2 时域均衡](../../../references/fan-6/#section-6-7-2) · PDF 第 178 页
- [《通信原理》第 6 版 §10.9.2 非理想信道的最佳基带传输系统](../../../references/fan-6/#section-10-9-2) · PDF 第 336 页
- [Digital Communications, 5th ed. §9.2–4 Signal Design for Channels with Distortion](../../../references/proakis/#section-9-2-4) · PDF 第 638 页
- [Digital Communications, 5th ed. §9.4 Linear Equalization](../../../references/proakis/#section-9-4) · PDF 第 659 页
- [Digital Communications, 5th ed. §9.5 Decision-Feedback Equalization](../../../references/proakis/#section-9-5) · PDF 第 680 页
- [Digital Communications, 5th ed. §9.7 Iterative Equalization and Decoding—Turbo Equalization](../../../references/proakis/#section-9-7) · PDF 第 690 页
