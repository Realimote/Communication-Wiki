---
title: "通信中常用的随机变量"
description: "噪声、衰落和误差事件用概率表示。先确定你在研究一个实数、一个复数的幅度，还是多个平方的和。"
lesson: "random-variables"
---

# 通信中常用的随机变量

噪声、衰落和误差事件用概率表示。先确定你在研究一个实数、一个复数的幅度，还是多个平方的和。

<aside class="reading-note">

**第一遍怎么读**

先练均值、方差和高斯尾概率。遇到衰落专题时再回来查 Rayleigh、Rice 和其他分布。

</aside>

## 相关先修知识

- [事件、概率与随机变量](../../../prep/probability/random-variable/) · 辨别通信模型里的实量、复量和幅度
- [概率质量、概率密度与分布函数](../../../prep/probability/density/) · 读懂正态、Rayleigh 等分布
- [期望、方差与均方值](../../../prep/probability/moments/) · 计算 I/Q 各路方差和总噪声功率
- [高斯分布、标准化与 Q 函数](../../../prep/probability/gaussian/) · 标准化高斯变量并理解联合高斯
- [两个随机变量的协方差与相关系数](../../../prep/probability/correlation/) · 区分独立、不相关与联合高斯

## 分布与数字特征

CDF 为 $P(X\le x)$，连续情况下 PDF 是其导数。期望是按概率平均，方差 $\mathbb{E}[|X-\mu|^2]$ 衡量波动；协方差描述线性联动。独立比不相关更强。

## 正态与 Q 函数

标准化 $Z=\frac{X-\mu}{\sigma}$ 后，越过阈值 a 的右尾为 $Q\!\left(\frac{a-\mu}{\sigma}\right)$。多个变量联合高斯时，不相关可推出独立；各个边缘都为高斯并不足以推出联合高斯。

## 指数、χ²、Rayleigh 与 Rice

若 I、Q 独立零均值同方差高斯，则包络为 Rayleigh，包络平方为指数分布。有确定复均值时包络为 Rice；多个独立高斯平方求和产生 $\chi^2$ 或带非中心参数的版本。

## 对数正态与特殊函数

乘性影响在对数域相加，近似高斯时线性域可为对数正态。接收机常用 Q/erfc 写尾概率，Rice 密度的贝塞尔项来自按角度积分。

## 尾界

Markov 用非负变量期望上界尾部，Chebyshev 用二阶矩界任意分布偏离均值的概率。Chernoff 对 $e^{tx}$ 套 Markov 再优化 t，常用于误码率或编码指数。

## 大数定律与中心极限定理

前者解释长时间样本平均接近期望所需的条件；后者在适当独立和方差条件下给归一化和的近似高斯分布，说明许多小贡献相加为何呈钟形。

## 复随机向量

用协方差 $\mathbb{E}[(z-\mu)(z-\mu)^\mathrm{H}]$ 和伪协方差 $\mathbb{E}[(z-\mu)(z-\mu)^\mathsf{T}]$ 描述二阶性质。伪协方差为零称 proper，圆对称要求整组分布在公共相位旋转下不变。

## 自测

I、Q 独立且方差各为 0.25。$\mathbb{E}[|I+jQ|^2]$ 为多少？

<details class="exercise">
<summary>查看解答</summary>

若两路零均值，则为 $\mathbb{E}[I^2]+\mathbb{E}[Q^2]=0.5$。

</details>

## 教材对读

- [《通信原理》第 6 版 §3.1 随机过程的基本概念](../../../references/fan-6/#section-3-1) · PDF 第 50 页
- [《通信原理》第 6 版 §3.3 高斯随机过程](../../../references/fan-6/#section-3-3) · PDF 第 59 页
- [Digital Communications, 5th ed. §2.3 Some Useful Random Variables](../../../references/proakis/#section-2-3) · PDF 第 59 页
- [Digital Communications, 5th ed. §2.4 Bounds on Tail Probabilities](../../../references/proakis/#section-2-4) · PDF 第 75 页
- [Digital Communications, 5th ed. §2.5 Limit Theorems for Sums of Random Variables](../../../references/proakis/#section-2-5) · PDF 第 82 页
- [Digital Communications, 5th ed. §2.6 Complex Random Variables](../../../references/proakis/#section-2-6) · PDF 第 82 页

## 配套实验

- [核对复噪声功率与单路方差](../../../lab/#calibration)
