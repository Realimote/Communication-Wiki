---
title: "互相关、自相关与时延"
description: "把一个波形在时间轴上来回移动，记录它和另一个波形的重叠程度，便得到一条随时延变化的曲线。"
lesson: "prep-cross-correlation"
---

# 互相关、自相关与时延

把一个波形在时间轴上来回移动，记录它和另一个波形的重叠程度，便得到一条随时延变化的曲线。

## 这节课用到

- [两个随机变量的协方差与相关系数](../correlation/)
- [卷积与延迟副本相加](../../signals/convolution/)

## 给两个确知信号定义互相关

对有限能量信号，固定时延 τ，乘 $x(t)$ 和延迟后的 $y(t-\tau)$ 的共轭，再积分。本页统一用 $y(t-\tau)$ 表示延迟。一些教材会把 τ 的符号反过来。自相关令 $y=x$，零时延就是信号能量。与卷积比较时，把第二个信号先做时间反转并共轭。

$$
\begin{aligned}
R_{xy}(\tau) &= \int x(t)y^*(t-\tau)\,dt = (x * y^*(-\cdot))(\tau) \\
R_{xx}(0) &= \int |x(t)|^2\,dt
\end{aligned}
$$

## 怎样读相关峰

若 $x(t)=y(t-3\,\mathrm{ms})$，即 x 是晚到的 y，把模板 y 延迟 3 ms 后便对齐。在本页约定下，相关幅度在 $\tau=+3\,\mathrm{ms}$ 处达到最大值。单位幅度、宽 1 ms 的矩形脉冲和自身做相关，随着 $|\tau |$ 增大，积分等于逐渐减小的重叠长度。

## 随机波形改用统计平均

对 $X(t)$ 与 $Y(s)$，先固定两个时刻，在重复试验间取 $\mathbb{E}[X(t)Y^*(s)]$，得到互相关。令 $X=Y$ 得到自相关。去均值后再做同样运算得到互协方差。对同一过程同一时刻，自相关得均方值，去均值版本得方差。

$$
\begin{aligned}
R_{XY}(t,s) &= \mathbb{E}[X(t)Y^*(s)] \\
R_{XX}(t,t) &= \mathbb{E}[|X(t)|^2]
\end{aligned}
$$

## 自测

单位幅度、宽 2 ms 的矩形脉冲，零时延和 0.5 ms 时延的自相关各是多少？

<details class="exercise">
<summary>查看解答</summary>

重叠长度分别是 2 ms 和 1.5 ms。若积分的时间单位用秒，数值分别为 0.002 和 0.0015。

</details>

## 在通信原理中用到

- [确知信号、频谱与相关](../../../topics/signals/spectra/) · 联系确定信号的相关与频谱
- [MAP、ML、匹配滤波与充分统计量](../../../topics/modulation/optimum/) · 把匹配滤波看成与模板相关
- [载波相位、频偏与符号定时](../../../topics/transmission/synchronization/) · 扫时延寻找训练序列

## 哪些先修课会用到它

- [随机过程与广义平稳](../stationarity/)
