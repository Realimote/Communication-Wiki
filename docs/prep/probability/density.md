---
title: "概率质量、概率密度与分布函数"
description: "离散概率用求和，连续概率用积分。密度图上区间对应的面积就是落在该区间的概率。"
lesson: "prep-density"
---

# 概率质量、概率密度与分布函数

离散概率用求和，连续概率用积分。密度图上区间对应的面积就是落在该区间的概率。

## 这节课用到

- [事件、概率与随机变量](../random-variable/)

## 离散情形逐点分配概率

概率质量函数 $p_X(x)=P(X=x)$。若 X 等概取 −1 或 +1，则两个点各有 $\frac12$。$F_X(a)=P(X\le a)$ 在这两个点各跳跃 $\frac12$。

## 连续情形积累密度

绝对连续情形下，概率密度 $f_X(x)$ 非负，全实轴总面积为 1。$F_X(a)$ 是从 $-\infty$ 积到 a 的面积。对连续分布，落在单个点上的概率为零，开闭端点的概率相同。密度的单位是取值单位的倒数，例如 1/V。

$$
\begin{aligned}
F_X(a) &= \int_{-\infty}^{a} f_X(x)\,dx \\
P(a\le X\le b) &= \int_a^b f_X(x)\,dx
\end{aligned}
$$

## 从均匀电压算一次

若 X 均匀分布在 $[0,0.5]\,\mathrm{V}$，密度在区间内等于 $2\,\mathrm{V}^{-1}$，区间外为 0。0.1 到 0.2 V 的面积是 $2\times 0.1=0.2$。密度高度可以超过 1，概率由面积给出。

## 自测

均匀电压 X 在 $[-1,1]\,\mathrm{V}$ 时，$P(|X|\le 0.25)$ 是多少？

<details class="exercise">
<summary>查看解答</summary>

密度为 $\frac12\,\mathrm{V}^{-1}$，区间 $[-0.25,0.25]$ 宽 0.5 V，面积 0.25。

</details>

## 在通信原理中用到

- [通信中常用的随机变量](../../../topics/signals/random-variables/) · 读懂正态、Rayleigh 等分布
- [量化、PCM 与电话编码](../../../topics/analog/quantization/) · 用密度计算输入落入某个量化区间的概率
- [相干接收、误码率与功率受限信号](../../../topics/modulation/error-rate/) · 用高斯曲线下面积计算误判概率

## 哪些先修课会用到它

- [期望、方差与均方值](../moments/)
