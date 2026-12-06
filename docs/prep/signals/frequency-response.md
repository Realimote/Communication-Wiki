---
title: "频率响应的幅度与相位"
description: "对 LTI 系统，每个复指数输入保留原来的频率。频率响应告诉你它被放大多少、转了多少相位。"
lesson: "prep-frequency-response"
---

# 频率响应的幅度与相位

对 LTI 系统，每个复指数输入保留原来的频率。频率响应告诉你它被放大多少、转了多少相位。

## 这节课用到

- [线性时不变系统与冲激响应](../lti/)

## 把复指数代进卷积

换一种卷积写法 $\int h(\tau)x(t-\tau)\,d\tau$。输入 $\exp(j2\pi ft)$ 时，输出积分里的 $\exp(j2\pi ft)$ 可提到积分外，余下恰为 h 的傅里叶变换。在频域，复数 $H(f)$ 单独作用在每个频率。

$$
\begin{aligned}
H(f) &= \int h(\tau)\exp(-j2\pi f\tau)\,d\tau \\
x(t) &= \exp(j2\pi ft) \quad \Longrightarrow\quad y(t) = H(f)\exp(j2\pi ft) \\
Y(f) &= H(f)X(f) \quad \text{（任意适用的输入）}
\end{aligned}
$$

## 幅度、相位和功率各看什么

$|H(f)|$ 是振幅比，$\arg H(f)$ 是相移，$|H(f)|^2$ 是功率比。若系统的 h 为实数，正负频率响应互为共轭，对实余弦可直接写成 $|H(f)|\cos(2\pi ft+\arg H(f))$。

## 延时也会改变频率响应

$h(t)=\delta(t-T)$ 时，$H(f)=\exp(-j2\pi fT)$。所有频率的幅度都保持，频率越高相位向后转得越多。原时域只是整体晚到 T 秒，这是相位随频率线性变化的一个例子。

## 自测

某频率的 $|H|=1/2$，输入功率为 4 W，输出功率是多少？

<details class="exercise">
<summary>查看解答</summary>

幅度乘 $\frac12$，功率乘 $\frac14$，所以输出 1 W。

</details>

## 在通信原理中用到

- [复基带与信号空间](../../../topics/signals/iq/) · 把带通信道写为基带频率响应
- [线性均衡、DFE 与 Turbo 均衡](../../../topics/transmission/equalization/) · 解释频率衰减和均衡放大噪声
- [随机过程、平稳性与展开](../../../topics/signals/random-process/) · 推导滤波后功率谱

## 哪些先修课会用到它

- [低通、带通与滤波器](../filters/)
- [功率谱密度 PSD](../../probability/psd/)
