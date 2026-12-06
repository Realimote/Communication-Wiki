---
title: "随机过程、平稳性与展开"
description: "同一个过程既可以沿时间看一条样本轨迹，也可以在同一时刻比较许多次试验。"
lesson: "random-process"
---

# 随机过程、平稳性与展开

同一个过程既可以沿时间看一条样本轨迹，也可以在同一时刻比较许多次试验。

<aside class="reading-note">

**第一遍怎么读**

先算广义平稳白噪声通过低通的功率。循环平稳、马尔可夫链和 KL 展开可留到碰到相应模型时再读。

</aside>

## 相关先修知识

- [频率响应的幅度与相位](../../../prep/signals/frequency-response/) · 推导滤波后功率谱
- [低通、带通与滤波器](../../../prep/signals/filters/) · 计算噪声通过滤波器后的功率
- [随机过程与广义平稳](../../../prep/probability/stationarity/) · 理解平稳、各态历经与更一般的过程
- [功率谱密度 PSD](../../../prep/probability/psd/) · 从自相关得到 PSD 并计算滤波后噪声
- [白噪声、高斯白噪声与 AWGN](../../../prep/probability/white-noise/) · 计算白噪声过低通后功率

## 平稳与各态历经

严格平稳要求平移后联合分布不变。广义平稳只要求均值常数、自相关只依赖时差。各态历经进一步允许用一条长记录的时间平均代替统计平均；平稳本身不保证这一点。

## 相关、功率谱与 LTI

Wiener–Khinchin 关系把自相关变成 PSD。WSS 输入经过稳定 LTI 后，自相关的频域对应式是 $S_Y(f)=|H(f)|^2S_X(f)$。输出噪声计算要积分实际滤波器通带。

## 白噪声与有限带宽

理想双边白谱为 $\frac{N_0}{2}$，对应自相关 $\frac{N_0}{2}\delta(\tau)$。滤波后功率有限且通常出现时间相关；正交归一投影上的高斯坐标方差为 $\frac{N_0}{2}$。

## 窄带高斯过程

把噪声分为 I/Q；在合适的圆对称模型下，两路在同一时刻等方差且独立。包络 Rayleigh、相位均匀且独立。加入确定正弦后包络可为 Rice，相位集中程度随信噪比变。

## 循环平稳

周期发送的脉冲信号可有周期变化的二阶统计。例如不同符号相位下统计不同，间隔整数个符号周期的统计相同；功率谱常用时间平均相关。

## 马尔可夫链

下一个状态仅依赖当前状态；给出转移矩阵 P，稳态 π 满足 $\pi P=\pi$。对 CPM、编码网格或有记忆信道，可用状态把历史压缩。

## 采样与 KL 展开

带限 WSS 过程可在均方意义下由足够密的样本重建。KL 使用协方差算子的特征函数，使系数不相关并按特征值解释能量，截取前几项可最小化均方截断误差。

## 把白噪声投到坐标

对双边 PSD 为 $\frac{N_0}{2}$ 的实白噪声，$n_i=\int n(t)\phi_i^*(t)\,dt$。用 δ 把二重积分折成内积，得到协方差 $\frac{N_0}{2}\langle\phi_i,\phi_j\rangle$。实标准正交基使协方差对角化；联合高斯再提供独立性。

## 二状态链算例

若从 0 到 1 的转移概率为 a，从 1 到 0 为 b，稳态流量须满足 $\pi_0a=\pi_1b$，归一后得到 $\pi_1=\frac{a}{a+b}$。若 $a+b=0$，两个状态互不相通，稳态不唯一。

## 自测

双边 PSD 为 $\frac{N_0}{2}$ 的白噪声通过单位增益、通带 $[-B,B]$ 的理想低通，输出功率是多少？

<details class="exercise">
<summary>查看解答</summary>

积分 $\frac{N_0}{2}\times 2B=N_0B$。

</details>

## 教材对读

- [《通信原理》第 6 版 §3.2 平稳随机过程](../../../references/fan-6/#section-3-2) · PDF 第 53 页
- [《通信原理》第 6 版 §3.4 平稳随机过程通过线性系统](../../../references/fan-6/#section-3-4) · PDF 第 62 页
- [《通信原理》第 6 版 §3.5 窄带随机过程](../../../references/fan-6/#section-3-5) · PDF 第 64 页
- [《通信原理》第 6 版 §3.6 正弦波加窄带高斯噪声](../../../references/fan-6/#section-3-6) · PDF 第 68 页
- [《通信原理》第 6 版 §3.7 高斯白噪声和带限白噪声](../../../references/fan-6/#section-3-7) · PDF 第 71 页
- [Digital Communications, 5th ed. §2.7 Random Processes](../../../references/proakis/#section-2-7) · PDF 第 85 页
- [Digital Communications, 5th ed. §2.8 Series Expansion of Random Processes](../../../references/proakis/#section-2-8) · PDF 第 93 页
- [Digital Communications, 5th ed. §2.9 Bandpass and Lowpass Random Processes](../../../references/proakis/#section-2-9) · PDF 第 97 页

## 配套实验

- [联系星座实验中的 AWGN](../../../lab/#calibration)
