---
title: "傅里叶变换与连续频谱"
description: "一次性发出的脉冲也有频率结构。每个频率的复系数可以用积分计算。"
lesson: "prep-fourier-transform"
---

# 傅里叶变换与连续频谱

一次性发出的脉冲也有频率结构。每个频率的复系数可以用积分计算。

## 这节课用到

- [傅里叶级数与周期信号](../fourier-series/)

## 从一串谱线想到连续变量

把单个脉冲每隔 T₀ 重复一次，谐波间隔是 1/T₀。逐渐增大 T₀，脉冲之间越隔越远，谱线越密。极限直觉是把求和换成对频率的积分。以下始终用 f（Hz），两式积分范围都是全实轴。

<pre class="equation">X(f)=∫ x(t)exp(−j2πft) dt
x(t)=∫ X(f)exp(j2πft) df</pre>

## 把矩形脉冲积分出来

设 x(t) 在 [−T/2,T/2] 内为 1，其余为 0。对指数直接积分，把上下限相减，再用欧拉公式转成正弦。脉冲面积是 T，所以 f=0 处的极限为 T。

<pre class="equation">X(f)=∫[−T/2,T/2] exp(−j2πft) dt
    =sin(πfT)/(πf)=T·sinc(fT)
sinc(u)=sin(πu)/(πu)，sinc(0)=1</pre>

## 读频谱并搬移

首个正零点 f=1/T，T 减半后首零点翻倍，矩形脉冲的频谱仍有无限旁瓣。|X(f)| 是幅度谱，∫|X(f)|²df 等于有限能量信号的 ∫|x(t)|²dt。乘 exp(j2πf꜀t) 相当于在变换核里用 f−f꜀ 替代 f，所以谱整体右移 f꜀。

<pre class="equation">x(t)·exp(j2πf꜀t) 对应 X(f−f꜀)</pre>

## 自测

把 1 ms 宽的单位幅度矩形脉冲缩成 0.5 ms，首个正零点和 X(0) 如何变？

<details class="exercise">
<summary>查看解答</summary>

首零点由 1 kHz 变为 2 kHz，X(0) 是脉冲面积，由 0.001 变为 0.0005（时间用秒）。

</details>

## 在通信原理中用到

- [确知信号、频谱与相关](../../../topics/signals/spectra/) · 计算矩形脉冲频谱和能量谱
- [线性模拟调制与相干解调](../../../topics/analog/am/) · 推导频谱搬移与边带
- [码型、脉冲成形与调制功率谱](../../../topics/modulation/mod-spectrum/) · 从脉冲形状读频谱宽度

## 哪些先修课会用到它

- [冲激函数 δ 与冲激列](../impulse/)
