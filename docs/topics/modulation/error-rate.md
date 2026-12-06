---
title: "相干接收、误码率与功率受限信号"
description: "先写接收机是否已知载波相位，再选 BER 或 SER。比较时用相同的 Eᵦ/N₀、信息率与带宽口径。"
lesson: "error-rate"
---

# 相干接收、误码率与功率受限信号

先写接收机是否已知载波相位，再选 BER 或 SER。比较时用相同的 $E_b/N_0$、信息率与带宽口径。

<aside class="reading-note">

**第一遍怎么读**

先只画 BPSK 的两个点与零门限，用正态尾概率算误码，再考虑多点星座。

</aside>

## 相关先修知识

- [概率质量、概率密度与分布函数](../../../prep/probability/density/) · 用高斯曲线下面积计算误判概率
- [高斯分布、标准化与 Q 函数](../../../prep/probability/gaussian/) · 从越界概率推导误码率
- [白噪声、高斯白噪声与 AWGN](../../../prep/probability/white-noise/) · 从 $N_0$ 读出判决变量的噪声方差

## 二进制双极性与单极性

双极性为 $\pm\sqrt{E_b}$，等先验门限 0，$\mathrm{BER}=Q\!\left(\sqrt{\frac{2E_b}{N_0}}\right)$。单极/OOK 有一个零点，等先验门限在两均值中间。若以平均 $E_b$ 描述，需要将非零符号能量取 $2E_b$。

## 正交与反极性

相干二进制正交信号的距离为 $\sqrt{2E_b}$，$\mathrm{BER}=Q\!\left(\sqrt{\frac{E_b}{N_0}}\right)$。固定每比特能量时，反极性距离更大；非相干的 FSK 和 DPSK 则要用对应能量或相位差判决模型。

## M-PAM、方形 QAM

等概 M-PAM 的内部点两侧都可能越界，端点只有一侧。方形 QAM 利用同方差独立 I/Q 的正确概率相乘，$\mathrm{SER}=1-P(\text{两轴均正确})$。格雷 $\mathrm{BER}\approx\frac{\mathrm{SER}}{\log_2 M}$ 适用于邻点错占主导时。

## MPSK 与 QPSK

MPSK 的最小距离来自单位圆弦长。相干 Gray QPSK 的两轴比特错误独立且概率 $p=Q\!\left(\sqrt{\frac{2E_b}{N_0}}\right)$，$\mathrm{SER}=2p-p^2$。从教材的符号错误曲线不能推出整帧分类准确率。

## M 维正交、双正交、单纯形

正交点每个用一个坐标轴；双正交让每轴有正负两点；单纯形把 M 点置于 M−1 维等距结构。较多维数可用来提升功率效率，但通常需要更多时频自由度。

## 格和多维边界

格是基矩阵乘整数向量的集合。有限通信星座还需截取并整形；最小距离影响高 SNR 错误事件，邻点数和平均能量也重要。

## 相干 M-PAM 精确 SER

等概、相邻间距 d 时，端点各有一个越界方向，内部点各有两个。平均得到 $\frac{2(M-1)}{M}Q\!\left(\frac{d}{\sqrt{2N_0}}\right)$，再用 $E_s=\frac{(M^2-1)d^2}{12}$ 可换成 SNR。

## MPSK 高 SNR 近似

$M>2$ 且邻区越界占主导时，$P_s\approx 2Q\!\left(\sqrt{\frac{2E_s}{N_0}}\sin\!\frac{\pi}{M}\right)$。BPSK 用一维精确式；QPSK 可用两轴独立的 $2p-p^2$。

## 自测

两轴比特错误率均为 0.01 且独立，QPSK 的 SER 是多少？

<details class="exercise">
<summary>查看解答</summary>

$1-0.99^2=0.0199$，BER 仍是 0.01。

</details>

## 教材对读

- [《通信原理》第 6 版 §6.5 基带传输系统的抗噪声性能](../../../references/fan-6/#section-6-5) · PDF 第 167 页
- [《通信原理》第 6 版 §7.2 二进制数字调制系统的抗噪声性能](../../../references/fan-6/#section-7-2) · PDF 第 208 页
- [《通信原理》第 6 版 §7.3 二进制数字调制系统的性能比较](../../../references/fan-6/#section-7-3) · PDF 第 226 页
- [《通信原理》第 6 版 §7.5 多进制数字调制系统的抗噪声性能](../../../references/fan-6/#section-7-5) · PDF 第 240 页
- [《通信原理》第 6 版 §10.4 确知数字信号最佳接收的误码率](../../../references/fan-6/#section-10-4) · PDF 第 318 页
- [《通信原理》第 6 版 附录 B 误差函数数值表](../../../references/fan-6/#section-b) · PDF 第 487 页
- [《通信原理》第 6 版 附录 D 式 (7.5–18) 和式 (7.5–20) 的推导](../../../references/fan-6/#section-d) · PDF 第 490 页
- [《通信原理》第 6 版 附录 G 式 (10.4–1) 的计算](../../../references/fan-6/#section-g) · PDF 第 497 页
- [Digital Communications, 5th ed. §4.3 Optimal Detection and Error Probability for Band-Limited Signaling](../../../references/proakis/#section-4-3) · PDF 第 207 页
- [Digital Communications, 5th ed. §4.4 Optimal Detection and Error Probability for Power-Limited Signaling](../../../references/proakis/#section-4-4) · PDF 第 222 页
- [Digital Communications, 5th ed. §4.6 A Comparison of Digital Signaling Methods](../../../references/proakis/#section-4-6) · PDF 第 245 页
- [Digital Communications, 5th ed. §4.7 Lattices and Constellations Based on Lattices](../../../references/proakis/#section-4-7) · PDF 第 249 页
- [Digital Communications, 5th ed. 附录 B Error Probability for Multichannel Binary Signals](../../../references/proakis/#section-b) · PDF 第 1109 页

## 配套实验

- [比较整帧准确率与符号错误率](../../../lab/#matrix)
