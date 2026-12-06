---
title: "并行子信道、OFDM 与循环前缀"
description: "宽带有多径时，把一个快信号拆成多个慢子载波。满足保护条件后，每个子载波可近似用一个复数乘法描述。"
lesson: "ofdm"
---

# 并行子信道、OFDM 与循环前缀

宽带有多径时，把一个快信号拆成多个慢子载波。满足保护条件后，每个子载波可近似用一个复数乘法描述。

## 相关先修知识

- [欧拉公式与复指数](../../../prep/signals/euler/) · 认出不同频率的复指数子载波
- [傅里叶级数与周期信号](../../../prep/signals/fourier-series/) · 理解整数间隔子载波的正交条件
- [卷积与延迟副本相加](../../../prep/signals/convolution/) · 继续学习循环卷积和循环前缀

## 多信道 AWGN 与合并

若多个独立观测承载同一二进制或 M 进制正交消息，整体似然为各分支似然的乘积，对数度量可相加。已知复增益时按共轭和噪声方差加权；未知相位时常用能量合并。

## 正交与 FFT

有用符号时长 $T_u$，子载波间隔 $\Delta f=\frac{1}{T_u}$，则复指数在一窗内积分正交。IFFT 将频域符号变为时域采样，接收 FFT 恢复各正交坐标；两端的 FFT 缩放约定要一致。

## 循环前缀

复制尾部以覆盖有限时延扩展。若 CP 至少为离散信道记忆且窗口对齐，去 CP 后线性卷积在块内化成循环卷积，FFT 后 $Y_k=H_kX_k+N_k$。导频可估 $H_k$，每子载波做一抽头均衡。

## 频谱、防护与开销

子载波 sinc 主瓣会重叠但在正确采样点互为零。实际留空载波、保护带并可窗化以压旁瓣。CP 提高抗 ISI 能力，也降低时间效率。

## Doppler 与 ICI

信道在一个符号内变化、或存在频偏时，子载波的正交不再严格。频域会出现对角线之外的耦合，可用频偏校正、频域均衡或干扰消除补偿。

## 两抽头验证循环卷积

通道抽头为 $(1,a)$。去掉足够长的 CP 后块首样本变为 $x_0+ax_{n-1}$，块内其余采样为 $x_i+ax_{i-1}$。若前缀不足，首项会带入上一块的符号。

## 自测

64 个有用采样和 16 个 CP 采样，时间效率是多少？

<details class="exercise">
<summary>查看解答</summary>

$\frac{64}{64+16}=80\%$，还未扣除导频和空子载波。

</details>

## 教材对读

- [《通信原理》第 6 版 §8.3 正交频分复用](../../../references/fan-6/#section-8-3) · PDF 第 265 页
- [Digital Communications, 5th ed. §11.1 Multichannel Digital Communications in AWGN Channels](../../../references/proakis/#section-11-1) · PDF 第 756 页
- [Digital Communications, 5th ed. §11.2 Multicarrier Communications](../../../references/proakis/#section-11-2) · PDF 第 762 页
- [Digital Communications, 5th ed. §11.2–1 Single-Carrier Versus Multicarrier Modulation](../../../references/proakis/#section-11-2-1) · PDF 第 762 页
- [Digital Communications, 5th ed. §11.2–3 Orthogonal Frequency Division Multiplexing (OFDM)](../../../references/proakis/#section-11-2-3) · PDF 第 765 页
- [Digital Communications, 5th ed. §11.2–4 Modulation and Demodulation in an OFDM System](../../../references/proakis/#section-11-2-4) · PDF 第 766 页
- [Digital Communications, 5th ed. §11.2–5 An FFT Algorithm Implementation of an OFDM System](../../../references/proakis/#section-11-2-5) · PDF 第 768 页
- [Digital Communications, 5th ed. §11.2–6 Spectral Characteristics of Multicarrier Signals](../../../references/proakis/#section-11-2-6) · PDF 第 771 页
- [Digital Communications, 5th ed. §13.6 Multicarrier Modulation (OFDM)](../../../references/proakis/#section-13-6) · PDF 第 903 页
