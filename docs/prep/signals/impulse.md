---
title: "冲激函数 δ 与冲激列"
description: "把一个面积固定为 1 的脉冲无限压窄，就能理解冲激为什么可以从积分中取出单个时刻的值。"
lesson: "prep-impulse"
---

# 冲激函数 δ 与冲激列

把一个面积固定为 1 的脉冲无限压窄，就能理解冲激为什么可以从积分中取出单个时刻的值。

## 这节课用到

- [傅里叶变换与连续频谱](../fourier-transform/)

## 看面积怎样集中

取宽度 ε、高度 $\frac{1}{\varepsilon}$ 的矩形，面积一直为 1。与一个在 $t_0$ 附近连续的函数 $g(t)$ 相乘再积分，得到 g 在窄区间的平均，令 $\varepsilon\to 0$ 后得到 $g(t_0)$。δ 是按这种积分作用定义的广义函数，计算中用面积和筛选性质。

$$
\begin{aligned}
\int \delta(t-t_0)\,dt &= 1 \\
\int g(t)\delta(t-t_0)\,dt &= g(t_0)
\end{aligned}
$$

## 和频谱有什么关系

在傅里叶变换中令 $g(t)=\exp(-j2\pi ft)$。原点冲激的频谱等于常数 1，移到 $t_0$ 后频谱多出随频率变化的相位。反过来，恒定的频率谱对应时域冲激。纯余弦的两条谱线也用 δ 表示，每根线的权重来自它的复指数系数。

$$
\begin{aligned}
\delta(t-t_0) &\longleftrightarrow \exp(-j2\pi ft_0) \\
\cos(2\pi f_0t) &\longleftrightarrow \frac{\delta(f-f_0)+\delta(f+f_0)}{2}, \quad f_0>0
\end{aligned}
$$

## 从一个冲激到一串样本

在每个 $nT_s$ 放一个单位冲激，乘以 $x(t)$ 后，每根冲激面积变成样值 $x(nT_s)$。用它可以把离散样本放在连续时间轴上，方便分析采样频谱。

$$
x(t)\sum_n \delta(t-nT_s) = \sum_n x(nT_s)\delta(t-nT_s)
$$

## 自测

$\int(t^2+1)\cdot 3\delta(t-2)\,dt$ 等于多少？

<details class="exercise">
<summary>查看解答</summary>

在 $t=2$ 取函数值，再乘冲激面积 3，得到 $3(4+1)=15$。

</details>

## 在通信原理中用到

- [确知信号、频谱与相关](../../../topics/signals/spectra/) · 用 δ 的面积解释谱线
- [抽样与模拟脉冲调制](../../../topics/analog/sampling/) · 用冲激列表示采样

## 哪些先修课会用到它

- [卷积与延迟副本相加](../convolution/)
- [采样定理、混叠与理想重建](../sampling-theorem/)
