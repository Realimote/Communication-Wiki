---
title: "复基带与信号空间"
description: "把波形投影为有限维坐标。对接收机来说，保留能区分候选波形的坐标比保留全部时域采样更直接。"
lesson: "iq"
---

# 复基带与信号空间

把波形投影为有限维坐标。对接收机来说，保留能区分候选波形的坐标比保留全部时域采样更直接。

<aside class="reading-note">

**第一遍怎么读**

先用星座点写出实载波波形，再算一道投影题。矩阵与奇异值可以学多天线时再读。

</aside>

## 相关先修知识

- [复数、复平面与相位](../../../prep/signals/complex/) · 读懂复包络 I+jQ
- [欧拉公式与复指数](../../../prep/signals/euler/) · 解释乘载波与相位旋转
- [正弦信号的复表示与 I/Q](../../../prep/signals/sinusoids/) · 从 I+jQ 推出真实带通波形
- [频率响应的幅度与相位](../../../prep/signals/frequency-response/) · 把带通信道写为基带频率响应

## 带通等效低通

定义 $x_{\mathrm{RF}}=\operatorname{Re}\!\left\{x_{\mathrm{BB}}e^{j2\pi f_ct}\right\}$，则 $x_{\mathrm{BB}}=I+jQ$，对应 $I\cos(2\pi f_ct)-Q\sin(2\pi f_ct)$。相干下变频后用低通去掉两倍载频分量；下变频的相位误差表现为 I/Q 平面旋转。

## 能量与约定

在上述不含 $\sqrt2$ 的定义及正负边带不重叠条件下，带通能量为复包络能量的一半。采用带 $\sqrt2$ 的归一化可令二者相等；代入任何 SNR 公式前核对约定。

## 带通系统的低通模型

把通带频响 $H(f_c+f)$ 平移到基带得到等效线性系统。用复脉冲响应同时表示幅度和相位，适合实现卷积型信道仿真。

## 线性空间和距离

内积 $\langle x,y\rangle=\int x(t)y^*(t)\,dt$。用标准正交基 $\phi_i$ 表示 $s(t)=\sum_i s_i\phi_i(t)$，内积、能量、欧氏距离在坐标中保持，可将波形判决写成向量问题。

## Gram–Schmidt

逐个取波形，减去在已有基上的投影，残量非零时归一化并加入；若残量为零，说明该波形没有提供新方向。基的选择并不唯一，但不同正交基给相同能量和距离。

## 矩阵与奇异值

对协方差或 $H^\mathrm{H}H$ 求特征向量可找到正交主方向；$H=U\Sigma V^\mathrm{H}$ 把任意线性信道拆成旋转、分支增益和旋转，在 MIMO 中对应并行空间子信道。

## 自测

向量 $u=(1,0)$、$v=(1,1)$ 做 Gram–Schmidt，第二个单位基是什么？

<details class="exercise">
<summary>查看解答</summary>

v 在 u 上投影为 (1,0)，残量 (0,1) 已是单位长度。

</details>

## 教材对读

- [Digital Communications, 5th ed. §2.1 Bandpass and Lowpass Signal Representation](../../../references/proakis/#section-2-1) · PDF 第 37 页
- [Digital Communications, 5th ed. §2.2 Signal Space Representation of Waveforms](../../../references/proakis/#section-2-2) · PDF 第 47 页
- [Digital Communications, 5th ed. §A.1 Eigenvalues and Eigenvectors of a Matrix](../../../references/proakis/#section-a-1) · PDF 第 1105 页
- [Digital Communications, 5th ed. §A.2 Singular-Value Decomposition](../../../references/proakis/#section-a-2) · PDF 第 1106 页
- [《通信原理》第 6 版 §8.1 正交振幅调制](../../../references/fan-6/#section-8-1) · PDF 第 252 页

## 配套实验

- [观察 I/Q 坐标与初相旋转](../../../lab/#lab)
