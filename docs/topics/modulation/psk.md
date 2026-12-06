---
title: "PAM、PSK、QAM 与多维星座"
description: "调制器用比特选择一个星座点，用共同脉冲把它变成波形。星座尺寸、归一化和标号决定接收机如何比较。"
lesson: "psk"
---

# PAM、PSK、QAM 与多维星座

调制器用比特选择一个星座点，用共同脉冲把它变成波形。星座尺寸、归一化和标号决定接收机如何比较。

## 相关先修知识

- [复数、复平面与相位](../../../prep/signals/complex/) · 从坐标读出星座点的幅度和相位
- [正弦信号的复表示与 I/Q](../../../prep/signals/sinusoids/) · 把星座角度换成载波相位

## 符号和无记忆映射

$M=2^b$，每 b 位选一个波形。若输入独立，同一星座的逐符号选择无状态；脉冲成形可跨符号时刻，链路抽样无 ISI 仍需满足 Nyquist 条件。

## PAM / ASK

PAM 用一维脉冲幅值，如 $\pm 1$、$\pm 3$；等概 M-PAM 电平 $\pm(2i-1)$ 的平均平方为 $\frac{M^2-1}{3}$。ASK 把这些幅值搬到同一载波；OOK 特指一路有载波、一路为零。

## MPSK

相位等角间隔、幅度固定。单位半径的最小距离为 $2\sin(\pi/M)$，阶数升高时点更密。格雷标号让相邻符号只差一位，常降低较高 SNR 的 BER。

## 方形 QAM

I、Q 两轴各是独立的 PAM 分量；16QAM 的 $\pm 1$、$\pm 3$ 两轴各贡献平均能量 5，除 $\sqrt{10}$ 得单位总能量。与同阶 PSK 比较时，应先统一 $E_s$。

## 多维信号

使用频率、时间或多个正交脉冲增加维数；正交 M 进制用 M 个轴承载一个符号。计算距离之前统一基函数的能量，带宽与维数的代价也应记录。

## 自测

单位能量 16QAM 最近邻点的距离是多少？

<details class="exercise">
<summary>查看解答</summary>

原电平间隔为 2，归一化后为 $\frac{2}{\sqrt{10}}$。

</details>

## 教材对读

- [《通信原理》第 6 版 §7.1 二进制数字调制原理](../../../references/fan-6/#section-7-1) · PDF 第 194 页
- [《通信原理》第 6 版 §7.1.1 二进制振幅键控](../../../references/fan-6/#section-7-1-1) · PDF 第 195 页
- [《通信原理》第 6 版 §7.1.3 二进制相移键控](../../../references/fan-6/#section-7-1-3) · PDF 第 202 页
- [《通信原理》第 6 版 §7.4 多进制数字调制原理](../../../references/fan-6/#section-7-4) · PDF 第 227 页
- [《通信原理》第 6 版 §7.4.1 多进制振幅键控](../../../references/fan-6/#section-7-4-1) · PDF 第 228 页
- [《通信原理》第 6 版 §7.4.3 多进制相移键控](../../../references/fan-6/#section-7-4-3) · PDF 第 230 页
- [《通信原理》第 6 版 §8.1 正交振幅调制](../../../references/fan-6/#section-8-1) · PDF 第 252 页
- [Digital Communications, 5th ed. §3.1 Representation of Digitally Modulated Signals](../../../references/proakis/#section-3-1) · PDF 第 114 页
- [Digital Communications, 5th ed. §3.2 Memoryless Modulation Methods](../../../references/proakis/#section-3-2) · PDF 第 116 页
- [Digital Communications, 5th ed. §3.2–1 Pulse Amplitude Modulation (PAM)](../../../references/proakis/#section-3-2-1) · PDF 第 117 页
- [Digital Communications, 5th ed. §3.2–2 Phase Modulation](../../../references/proakis/#section-3-2-2) · PDF 第 120 页
- [Digital Communications, 5th ed. §3.2–3 Quadrature Amplitude Modulation](../../../references/proakis/#section-3-2-3) · PDF 第 122 页
- [Digital Communications, 5th ed. §3.2–4 Multidimensional Signaling](../../../references/proakis/#section-3-2-4) · PDF 第 127 页

## 配套实验

- [用星座实验台试 BPSK、QPSK、8PSK](../../../lab/#lab)
