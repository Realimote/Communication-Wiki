---
title: "期望、方差与均方值"
description: "期望描述中心，方差描述围绕中心的波动。噪声功率常用均方值表示。"
lesson: "prep-moments"
---

# 期望、方差与均方值

期望描述中心，方差描述围绕中心的波动。噪声功率常用均方值表示。

## 这节课用到

- [概率质量、概率密度与分布函数](../density/)

## 用概率做加权平均

期望 $\mathbb{E}[X]$ 是按概率加权的平均。离散用求和，连续用积分。若算 $\mathbb{E}[X^2]$，把求和或积分里的 x 换成 $x^2$。比如等概的 +1 和 −1 一次只能得到其中一个值，期望为 0。

$$
\begin{aligned}
\mu &= \mathbb{E}[X] \\
&= \begin{cases}
\displaystyle\sum_x x\,p_X(x), & \text{离散型}\\
\displaystyle\int x f_X(x)\,dx, & \text{连续型}
\end{cases}
\end{aligned}
$$

## 从定义推方差

用平方偏差测量波动。展开平方，利用 $\mathbb{E}[X]=\mu$，便得到 $\mathbb{E}[X^2]-\mu^2$。标准差 $\sigma=\sqrt{\operatorname{Var}(X)}$，与 X 使用同样单位。加一个固定偏置只改变均值，乘 a 使均值乘 a、方差乘 $a^2$。

$$
\begin{aligned}
\operatorname{Var}(X) &= \mathbb{E}[(X-\mu)^2] = \mathbb{E}[X^2]-\mu^2 \\
\mathbb{E}[X^2] &= \operatorname{Var}(X) + \mu^2 \\
\operatorname{Var}(aX+b) &= a^2\operatorname{Var}(X)
\end{aligned}
$$

## 从噪声样值通向功率

零均值实噪声的均方值等于方差，电压按单位电阻换算时可用它表示功率。复噪声 $Z=I+jQ$ 满足 $|Z|^2=I^2+Q^2$，所以两路功率相加。两个零均值分量各有方差 0.25 时，复噪声功率是 0.5。

## 自测

X 等概取 1 或 3。求均值、均方值、方差与标准差。

<details class="exercise">
<summary>查看解答</summary>

均值 2，均方值 $\frac{1+9}{2}=5$，方差 $5-4=1$，标准差 1。

</details>

## 在通信原理中用到

- [通信中常用的随机变量](../../../topics/signals/random-variables/) · 计算 I/Q 各路方差和总噪声功率
- [量化、PCM 与电话编码](../../../topics/analog/quantization/) · 估算量化误差均方值
- [信道容量、可靠性函数与截止速率](../../../topics/information/capacity/) · 用平均功率定义 SNR

## 哪些先修课会用到它

- [高斯分布、标准化与 Q 函数](../gaussian/)
- [两个随机变量的协方差与相关系数](../correlation/)
- [自信息、熵与信源编码](../../information/entropy/)
