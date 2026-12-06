---
title: "线性时不变系统与冲激响应"
description: "只要一个系统允许叠加，而且延时输入只会延时输出，就能用一次冲激响应预测其他输入。"
lesson: "prep-lti"
---

# 线性时不变系统与冲激响应

只要一个系统允许叠加，而且延时输入只会延时输出，就能用一次冲激响应预测其他输入。

## 这节课用到

- [卷积与延迟副本相加](../convolution/)

## 分别判断两个性质

系统 T 接收整个输入函数并给出输出。线性要求先加权叠加再送入系统，与分别通过再叠加的结果一样。时不变要求把输入延迟 $t_0$ 后，原输出也只延迟 $t_0$。例子 $T\{x\}(t)=t\,x(t)$ 保留叠加，但输入延迟后乘的是 t，延迟原输出乘的却是 $t-t_0$。

$$
\begin{aligned}
\text{线性} &\quad T\{ax_1+bx_2\} = aT\{x_1\}+bT\{x_2\} \\
\text{时不变} &\quad T\{x\}(t) = y(t) \quad \Longrightarrow\quad T\{x(\cdot-t_0)\}(t) = y(t-t_0)
\end{aligned}
$$

## 从冲激推到任意输入

把输入写成 $\int x(\tau)\delta(t-\tau)\,d\tau$。定义 $h(t)=T\{\delta\}(t)$。时不变把延时冲激变成 $h(t-\tau)$，线性让加权的响应相加，便得到卷积公式。离散时间也可把输入拆成一串加权单位脉冲。

$$
y(t) = \int x(\tau)h(t-\tau)\,d\tau = (x*h)(t)
$$

## 两个工程判断

$h(t)=0$ 对所有 $t<0$ 成立时，系统是因果的，当前输出只使用现在和过去的输入。理想低通的 sinc 响应向正、负时间延伸，因此实际滤波器需要近似。真实信道在短时间常可近似时不变，移动导致增益随时间变化时就要重新判断。

## 自测

$y(t)=2x(t-1)$ 是否为 LTI？输入 $\delta(t)$ 时输出是什么？

<details class="exercise">
<summary>查看解答</summary>

乘常数和固定延时都满足线性与时不变，$h(t)=2\delta(t-1)$。

</details>

## 在通信原理中用到

- [传输媒介、信道模型与链路预算](../../../topics/signals/channels/) · 判断何时可用固定的冲激响应
- [数字基带、Nyquist 准则与眼图](../../../topics/transmission/baseband/) · 把发端、信道与收端滤波器串起来
- [线性均衡、DFE 与 Turbo 均衡](../../../topics/transmission/equalization/) · 理解均衡器如何补偿信道

## 哪些先修课会用到它

- [频率响应的幅度与相位](../frequency-response/)
