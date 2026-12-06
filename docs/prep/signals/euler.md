---
title: "欧拉公式与复指数"
description: "eʲᶿ 描述单位圆上的转动。角度随时间匀速增加，就得到最基本的复指数信号。"
lesson: "prep-euler"
---

# 欧拉公式与复指数

$e^{j\theta}$ 描述单位圆上的转动。角度随时间匀速增加，就得到最基本的复指数信号。

## 这节课用到

- [复数、复平面与相位](../complex/)

## 用高数推一次

把指数的泰勒级数 $e^x=1+x+\frac{x^2}{2!}+\cdots$ 中的 x 换成 $j\theta$。偶数次幂依次产生实数项 1、$-\frac{\theta^2}{2!}$、$\frac{\theta^4}{4!}$。奇数次幂提取 j 后得到 θ、$-\frac{\theta^3}{3!}$、$\frac{\theta^5}{5!}$。它们分别是余弦和正弦的级数。

$$
\begin{aligned}
e^{j\theta} &= \cos\theta + j\sin\theta \\
e^{-j\theta} &= \cos\theta - j\sin\theta = (e^{j\theta})^*
\end{aligned}
$$

## 频率、角频率和周期

令 $\theta(t)=2\pi ft+\phi$，t 用秒，f 用 Hz（每秒转几圈），$\omega =2\pi f$ 用 rad/s（每秒转多少弧度）。φ 是 $t=0$ 的相位。$f>0$ 时逆时针，$f<0$ 时顺时针，$f=0$ 时角度恒定。$f\ne 0$ 时周期为 $\frac{1}{|f|}$。

$$
\begin{aligned}
z(t) &= A\exp\!\big(j(2\pi ft+\phi)\big), \quad A\ge 0 \\
\frac{d}{dt}\exp(j\omega t) &= j\omega\exp(j\omega t)
\end{aligned}
$$

## 手算一圈中的一点

取 $f=1\,\mathrm{Hz}$、$A=1$、$\phi =0$。$t=0,\,1/4,\,1/2,\,3/4$ 秒分别得到 $1,\,j,\,-1,\,-j$，到 1 秒回到 1。

## 自测

$\exp(-j2\pi \cdot 2t)$ 朝哪个方向转？多久转一圈？

<details class="exercise">
<summary>查看解答</summary>

顺时针，每秒 2 圈，周期 0.5 秒。

</details>

## 在通信原理中用到

- [复基带与信号空间](../../../topics/signals/iq/) · 解释乘载波与相位旋转
- [并行子信道、OFDM 与循环前缀](../../../topics/multicarrier/ofdm/) · 认出不同频率的复指数子载波
- [角度调制、调频噪声与频分复用](../../../topics/analog/fm/) · 理解角度调制的瞬时相位

## 哪些先修课会用到它

- [正弦信号的复表示与 I/Q](../sinusoids/)
