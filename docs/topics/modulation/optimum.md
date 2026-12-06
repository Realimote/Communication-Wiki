---
title: "MAP、ML、匹配滤波与充分统计量"
description: "最优接收的第一步是用正确的观测模型，第二步才是选择判决准则。"
lesson: "optimum"
---

# MAP、ML、匹配滤波与充分统计量

最优接收的第一步是用正确的观测模型，第二步才是选择判决准则。

<aside class="reading-note">

**第一遍怎么读**

先用两个高斯候选算一个门限，再用相关理解匹配滤波。读完后继续误码率专题。

</aside>

## 相关先修知识

- [事件、概率与随机变量](../../../prep/probability/random-variable/) · 区分先验概率、似然与后验概率
- [高斯分布、标准化与 Q 函数](../../../prep/probability/gaussian/) · 比较高斯条件密度并求门限
- [互相关、自相关与时延](../../../prep/probability/cross-correlation/) · 把匹配滤波看成与模板相关
- [白噪声、高斯白噪声与 AWGN](../../../prep/probability/white-noise/) · 理解匹配滤波下的噪声模型

## 随机参数与似然

确知信号的形状和相位已给定；随机相位或随机幅度需要给先验或统计描述。对候选消息计算 $p(r\mid s_i)$，MAP 乘先验 $P(s_i)$，ML 只比似然。等先验时两者相同。

## 白噪声中的最小距离

正交投影保留区分信号的分量，额外正交噪声与消息无关。等方差独立高斯下 ML 最小化 $\lVert r-s_i\rVert^2$；有色噪声先白化或使用协方差加权距离。

## 匹配滤波

模板 s 的最优样时 SNR 滤波器可取 $h(t)=s^*(T-t)$。在 T 采样得到相关内积。可用一组基函数的相关器实现；最大样时 SNR 不自动保证整个串行链路无 ISI。

## 最优基带链路

理想 AWGN 先最大化抽样 SNR，再检验整体脉冲的 Nyquist 条件；色噪声下最佳接收涉及噪声白化、信道响应和序列判决。把前端解调与后端判决分开做，可按各自性能定位损失。

## 两点误判与并合界

每实维噪声 $N_0/2$ 时，两候选欧氏距离 d 的等先验成对误判 $Q\!\left(\frac{d}{\sqrt{2N_0}}\right)$。多候选错误可用成对事件概率并合界；由于事件重叠，这不是精确和。

## 从似然推导门限

两个高斯候选的均值 $m_0<m_1$、共同方差 $\sigma^2$。展开对数似然比，二次项相消，门限为 $\frac{m_0+m_1}{2}+\frac{\sigma^2}{m_1-m_0}\ln\!\frac{P_0}{P_1}$。$P_0$ 越大，判为 1 需要的观测值越大。

## 匹配滤波的取等条件

固定采样时刻后，把无噪输出写成两个函数的内积，噪声方差正比于滤波器能量。Cauchy–Schwarz 上界在模板与滤波器的时间反转复共轭成比例时取等，从而得到匹配滤波。

## 自测

为什么等先验 AWGN 下去掉一个与所有候选波形正交的观测分量，判决不变？

<details class="exercise">
<summary>查看解答</summary>

该分量只含独立噪声，在所有候选的似然中都是同一因子。

</details>

## 教材对读

- [《通信原理》第 6 版 §10.1 数字信号的统计特性](../../../references/fan-6/#section-10-1) · PDF 第 312 页
- [《通信原理》第 6 版 §10.2 数字信号的最佳接收](../../../references/fan-6/#section-10-2) · PDF 第 314 页
- [《通信原理》第 6 版 §10.3 确知数字信号的最佳接收机](../../../references/fan-6/#section-10-3) · PDF 第 316 页
- [《通信原理》第 6 版 §10.7 实际接收机和最佳接收机的性能比较](../../../references/fan-6/#section-10-7) · PDF 第 325 页
- [《通信原理》第 6 版 §10.8 数字信号的匹配滤波接收法](../../../references/fan-6/#section-10-8) · PDF 第 325 页
- [《通信原理》第 6 版 §10.9 最佳基带传输系统](../../../references/fan-6/#section-10-9) · PDF 第 332 页
- [Digital Communications, 5th ed. §4.1 Waveform and Vector Channel Models](../../../references/proakis/#section-4-1) · PDF 第 179 页
- [Digital Communications, 5th ed. §4.2 Waveform and Vector AWGN Channels](../../../references/proakis/#section-4-2) · PDF 第 186 页
- [Digital Communications, 5th ed. §4.3–4 Demodulation and Detection](../../../references/proakis/#section-4-3-4) · PDF 第 220 页
- [Digital Communications, 5th ed. 附录 D Square Root Factorization](../../../references/proakis/#section-d) · PDF 第 1126 页

## 配套实验

- [对照启蒙手册里的符号判决](../../../lab/#guide)
