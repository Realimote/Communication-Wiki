---
title: "正弦信号的复表示与 I/Q"
description: "同一个余弦可以看成一支旋转箭头的投影，也可以写成两支反向旋转的复指数之和。"
lesson: "prep-sinusoids"
---

# 正弦信号的复表示与 I/Q

同一个余弦可以看成一支旋转箭头的投影，也可以写成两支反向旋转的复指数之和。

## 这节课用到

- [欧拉公式与复指数](../euler/)

## 把欧拉公式加起来和减开

两支反向旋转的箭头实部相同、虚部分别取正负。取平均得到余弦，取差后除以 $2j$ 得到正弦。实余弦因此在双边频谱中有 $\pm f_0$ 两个分量，系数是共轭对。

$$
\begin{aligned}
\cos\theta &= \frac{\exp(j\theta)+\exp(-j\theta)}{2} \\
\sin\theta &= \frac{\exp(j\theta)-\exp(-j\theta)}{2j}
\end{aligned}
$$

## 从复包络还原电波

令 I、Q 是两路实数或随时间变化的实信号，$f_c$ 是载波频率。用 $(I+jQ)$ 乘载波复指数，再取实部。展开乘法时 $j\cdot j=-1$，因此 Q 路在本页约定下带负号。

$$
\begin{aligned}
x(t) &= \operatorname{Re}\!\left\{(I(t)+jQ(t))\exp(j2\pi f_ct)\right\} \\
     &= I(t)\cos(2\pi f_ct)-Q(t)\sin(2\pi f_ct)
\end{aligned}
$$

## 从星座点手算波形

$I=1$、$Q=1$ 时，复包络的模为 $\sqrt2$，相位为 $\pi /4$。发出的实波形是 $\cos\theta-\sin\theta=\sqrt2\cos(\theta+\pi/4)$，其中 $\theta =2\pi f_ct$。星座点确定了这段载波的幅度和初始相位。

## 自测

若 $I=0$、$Q=-2$，实载波波形是什么？

<details class="exercise">
<summary>查看解答</summary>

代入 $I \cos \theta -Q \sin \theta$，得到 $2\sin \theta$。

</details>

## 在通信原理中用到

- [复基带与信号空间](../../../topics/signals/iq/) · 从 I+jQ 推出真实带通波形
- [线性模拟调制与相干解调](../../../topics/analog/am/) · 理解乘余弦为何产生两组边带
- [PAM、PSK、QAM 与多维星座](../../../topics/modulation/psk/) · 把星座角度换成载波相位

## 配套实验

- [到星座实验观察 I/Q 坐标](../../../lab/#lab)

## 哪些先修课会用到它

- [傅里叶级数与周期信号](../fourier-series/)
