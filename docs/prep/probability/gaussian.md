---
title: "高斯分布、标准化与 Q 函数"
description: "给定噪声的均值和标准差，就可以把越过判决门限的概率换成标准正态曲线下的一块面积。"
lesson: "prep-gaussian"
---

# 高斯分布、标准化与 Q 函数

给定噪声的均值和标准差，就可以把越过判决门限的概率换成标准正态曲线下的一块面积。

## 这节课用到

- [期望、方差与均方值](../moments/)

## 钟形由两个参数确定

高斯分布又称正态分布，写作 $X\sim\mathcal{N}(\mu,\sigma^2)$，其中 $\sigma >0$。μ 移动曲线中心，σ 增大时曲线变宽、峰值降低，面积保持 1。许多小而近似独立的扰动叠加时，中心极限定理提供采用高斯近似的理由。

$$
f_X(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)
$$

## 门限怎么换算

令 $Z=\frac{X-\mu}{\sigma}$，得到均值 0、方差 1 的标准正态。$Q(u)=P(Z>u)$ 是从 u 向右积分的面积。利用对称性，$P(X<a)=Q\!\left(\frac{\mu-a}{\sigma}\right)$。

$$
\begin{aligned}
Q(u) &= \frac{1}{\sqrt{2\pi}}\int_u^\infty \exp\!\left(-\frac{z^2}{2}\right)\,dz \\
P(X>a) &= Q\!\left(\frac{a-\mu}{\sigma}\right)
\end{aligned}
$$

## 用二元判决算一次

发送 +1，接收 $Y=1+N$，噪声 $N\sim\mathcal{N}(0,0.25)$。接收阈值为 0，收到负数就判错。$\sigma =0.5$，判错要求 $N<-1$，也就是 $Z<-2$，所以错误概率为 $Q(2)\approx 2.28\%$。

## 自测

用同一个 +1 和阈值 0，噪声标准差改为 1。错误概率变成什么？

<details class="exercise">
<summary>查看解答</summary>

$Q(1)\approx 15.87\%$。标准差增大后，门限与均值相差 1 个标准差。

</details>

## 在通信原理中用到

- [通信中常用的随机变量](../../../topics/signals/random-variables/) · 标准化高斯变量并理解联合高斯
- [MAP、ML、匹配滤波与充分统计量](../../../topics/modulation/optimum/) · 比较高斯条件密度并求门限
- [相干接收、误码率与功率受限信号](../../../topics/modulation/error-rate/) · 从越界概率推导误码率

## 哪些先修课会用到它

- [白噪声、高斯白噪声与 AWGN](../white-noise/)
