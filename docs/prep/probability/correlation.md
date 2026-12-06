---
title: "两个随机变量的协方差与相关系数"
description: "协方差观察两者相对均值的偏差是否一起变化。相关系数把它化为无量纲数。"
lesson: "prep-correlation"
---

# 两个随机变量的协方差与相关系数

协方差观察两者相对均值的偏差是否一起变化。相关系数把它化为无量纲数。

## 这节课用到

- [期望、方差与均方值](../moments/)

## 从两个偏差的乘积出发

以实变量为例，若 X 偏高时 Y 也经常偏高，中心化乘积多为正，协方差趋向正。若一高一低则趋向负。设两者方差有限且都非零，除以标准差的乘积得到 $\rho$，范围是 $[-1,1]$。

$$
\begin{aligned}
\operatorname{Cov}(X,Y) &= \mathbb{E}[(X-\mu_x)(Y-\mu_y)] = \mathbb{E}[XY] - \mu_x\mu_y \\
\rho &= \frac{\operatorname{Cov}(X,Y)}{\sigma_x\sigma_y}
\end{aligned}
$$

## 手算完全线性的一组数

X 等概取 −1、+1，$Y=3X+5$。均值分别为 0、5，协方差 $\mathbb{E}[3X^2]=3$。标准差分别为 1 和 3，因此相关系数为 1。未去均值的 $\mathbb{E}[XY]$ 在一般情形下与协方差有 $\mu_x\mu_y$ 的差。

## 零相关还能有怎样的关系

X 等概取 −1、0、+1，$Y=X^2$。$\mathbb{E}[X]=0$ 且 $\mathbb{E}[XY]=\mathbb{E}[X^3]=0$，所以协方差为 0，但 Y 由 X 决定。独立在二阶矩存在时推出不相关。两个变量联合高斯时，不相关也推出独立。

## 自测

X 等概取 $\pm 1$，$Y=-2X$。算协方差与相关系数。

<details class="exercise">
<summary>查看解答</summary>

协方差 $\mathbb{E}[-2X^2]=-2$。标准差分别是 1 和 2，相关系数为 −1。

</details>

## 在通信原理中用到

- [通信中常用的随机变量](../../../topics/signals/random-variables/) · 区分独立、不相关与联合高斯
- [自适应均衡、LMS、RLS 与盲均衡](../../../topics/transmission/adaptive/) · 理解均衡器使用的相关矩阵
- [预测编码、增量调制与数字复接](../../../topics/analog/prediction-mux/) · 从相关样本理解预测编码

## 哪些先修课会用到它

- [互相关、自相关与时延](../cross-correlation/)
