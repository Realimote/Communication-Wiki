---
title: "复数、复平面与相位"
description: "把一个复数看成平面上的箭头。横坐标和纵坐标，正是星座图里的 I 和 Q。"
lesson: "prep-complex"
---

# 复数、复平面与相位

把一个复数看成平面上的箭头。横坐标和纵坐标，正是星座图里的 I 和 Q。

## 从两个实数开始

通信里用 j 表示虚数单位，$j^2=-1$。$z=a+jb$ 的实部是 a，虚部是 b。在平面上标出 $(a,b)$，原点到这个点的距离 r 是模，横轴正方向到这支箭头的有向角 φ 是相位。零点的相位没有定义。

$$
\begin{aligned}
r &= \sqrt{a^2+b^2}, \qquad a = r\cos\phi,\quad b = r\sin\phi \\
z &= r(\cos\phi + j\sin\phi)
\end{aligned}
$$

## 共轭、平方模和乘法

把虚部换号得到共轭 $z^*$，在图上就是对实轴镜像。$zz^*=|z|^2$，因此复数的平方模自然把 I、Q 两路的平方加起来。乘两个非零复数时，模相乘，相位相加。乘 j 会让箭头逆时针转 90°。

$$
\begin{aligned}
(a+jb)(a-jb) &= a^2+b^2 \\
j(a+jb) &= -b+ja
\end{aligned}
$$

## 手算一个星座点

$z=1+j$ 的模为 $\sqrt2$、相位为 $\pi /4$。乘 j 后得到 $-1+j$，模仍是 $\sqrt2$，相位变成 $3\pi/4$。直接算 $\operatorname{arctan}(b/a)$ 可能选错象限，画图或用 $\operatorname{atan2}(b,a)$ 判断。

## 自测

$z=-\sqrt3+j$ 的模、相位和共轭分别是什么？

<details class="exercise">
<summary>查看解答</summary>

模为 2，点在第二象限，相位可取 $5\pi /6$，共轭为 $-\sqrt3-j$。

</details>

## 在通信原理中用到

- [复基带与信号空间](../../../topics/signals/iq/) · 读懂复包络 I+jQ
- [PAM、PSK、QAM 与多维星座](../../../topics/modulation/psk/) · 从坐标读出星座点的幅度和相位

## 哪些先修课会用到它

- [欧拉公式与复指数](../euler/)
