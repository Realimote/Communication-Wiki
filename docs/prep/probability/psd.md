---
title: "功率谱密度 PSD"
description: "功率谱密度告诉你平均功率分布在哪些频率。把频带内的密度积分，就能算落在该频带的功率。"
lesson: "prep-psd"
---

# 功率谱密度 PSD

功率谱密度告诉你平均功率分布在哪些频率。把频带内的密度积分，就能算落在该频带的功率。

## 这节课用到

- [随机过程与广义平稳](../stationarity/)
- [频率响应的幅度与相位](../../signals/frequency-response/)

## 为什么要看平均功率

持续噪声的记录越长，累积能量通常越多。分析这类平稳过程时，用单位时间的平均功率。双边 PSD $S_X(f)$ 的功率单位通常是 W/Hz，积分范围含正、负频率。一个有限能量脉冲可用 $|X(f)|^2$ 给出能量在频率上的分布。

## 自相关和 PSD 是一对傅里叶变换

对广义平稳过程，Wiener–Khinchin 关系给出 $R_X(\tau)$ 与 $S_X(f)$ 的联系。在逆变换取 $\tau =0$，所有复指数都变成 1，所以总功率就是 PSD 全频积分。若有恒定非零均值 μ，自相关多出 $|\mu |^2$，对应 $f=0$ 处的一根功率谱线。

$$
\begin{aligned}
S_X(f) &= \int R_X(\tau)\exp(-j2\pi f\tau)\,d\tau \\
\mathbb{E}[|X(t)|^2] &= R_X(0) = \int S_X(f)\,df
\end{aligned}
$$

## 利用滤波器算某段噪声的功率

稳定 LTI 系统把频率 f 的幅度乘 $H(f)$，功率密度乘 $|H(f)|^2$。若滤波后的双边密度在 −100 到 +100 Hz 恒为 2 mW/Hz，其余为 0，则频带内功率为 $(200\,\mathrm{Hz})\times(2\,\mathrm{mW/Hz})=400\,\mathrm{mW}$。

$$
\begin{aligned}
S_Y(f) &= |H(f)|^2 S_X(f) \\
P_Y &= \int |H(f)|^2 S_X(f)\,df
\end{aligned}
$$

## 自测

一个实噪声双边 PSD 只在 $[-50,50]\,\mathrm{Hz}$ 上为 0.01 W/Hz，单位增益低通只保留 $[-20,20]\,\mathrm{Hz}$，输出功率是多少？

<details class="exercise">
<summary>查看解答</summary>

输出密度高度仍为 0.01 W/Hz，通带宽度为 40 Hz，输出功率为 0.4 W。

</details>

## 在通信原理中用到

- [确知信号、频谱与相关](../../../topics/signals/spectra/) · 区分能量谱、功率谱与幅度谱
- [随机过程、平稳性与展开](../../../topics/signals/random-process/) · 从自相关得到 PSD 并计算滤波后噪声
- [码型、脉冲成形与调制功率谱](../../../topics/modulation/mod-spectrum/) · 比较不同脉冲成形的频带功率

## 哪些先修课会用到它

- [白噪声、高斯白噪声与 AWGN](../white-noise/)
