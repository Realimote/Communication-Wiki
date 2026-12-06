---
title: "附录工具、误差积分与查阅"
description: "附录适合在推导遇到某个数学工具时回读。先认出它服务于哪类问题，再核对适用假设。"
lesson: "appendices"
---

# 附录工具、误差积分与查阅

附录适合在推导遇到某个数学工具时回读。先认出它服务于哪类问题，再核对适用假设。

## Parseval、Q/erfc 与 Bessel

Parseval 将能量积分在时频域之间换算。$Q(x)=\frac12\operatorname{erfc}\!\left(\frac{x}{\sqrt2}\right)$，适合从高斯越阈推导 BER；Bessel 在单音 FM 的级数或随机相位积分中出现，应分清普通 $J_n$ 与修正 $I_0$。

## 采样、压扩与有限域附录

带通采样的证明检查移位谱是否重叠，A 律推导连接不同幅度区间的压缩速率，$\mathrm{GF}(2^m)$ 用不可约多项式建立扩域运算。可以从抽样、PCM 和循环码各课跳回这里。

## 二元和 M 相位错误积分

多信道二元信号常对各分支合并度量的分布求尾概率。M 相位接收可对相位差密度在错误扇区积分；固定相位、随机相位和起伏增益分别使用不同条件概率。

## 矩阵分解与平方根

特征分解用于协方差主轴，SVD 用于不定形 H 与伪逆。正定协方差 $R=LL^H$ 可用 Cholesky 因子；左乘 $L^{-1}$ 得白化，也可用分解实现稳定的递推最小二乘。

## 术语、参考与习题

先从正文找公式假设，再用附录缩写表、原书参考文献与答案校核。M、$N_0$、T、$E_b$ 常因章节约定而变化，推导时先用自己的符号表。

## 自测

若 n 的协方差为 $LL^H$，L 可逆，乘 $L^{-1}$ 后协方差是多少？

<details class="exercise">
<summary>查看解答</summary>

$L^{-1}LL^H(L^{-1})^H=I$，得到单位协方差。

</details>

## 教材对读

- [《通信原理》第 6 版 附录 A 巴塞瓦尔定理](../../../references/fan-6/#section-a) · PDF 第 485 页
- [《通信原理》第 6 版 附录 B 误差函数数值表](../../../references/fan-6/#section-b) · PDF 第 487 页
- [《通信原理》第 6 版 附录 C 贝塞尔函数数值表](../../../references/fan-6/#section-c) · PDF 第 489 页
- [《通信原理》第 6 版 附录 D 式 (7.5–18) 和式 (7.5–20) 的推导](../../../references/fan-6/#section-d) · PDF 第 490 页
- [《通信原理》第 6 版 附录 E 带通模拟信号抽样定理的证明](../../../references/fan-6/#section-e) · PDF 第 492 页
- [《通信原理》第 6 版 附录 F A 律的推导](../../../references/fan-6/#section-f) · PDF 第 495 页
- [《通信原理》第 6 版 附录 G 式 (10.4–1) 的计算](../../../references/fan-6/#section-g) · PDF 第 497 页
- [《通信原理》第 6 版 附录 H 式 (10.5–7) 的推导](../../../references/fan-6/#section-h) · PDF 第 499 页
- [《通信原理》第 6 版 附录 I 伽罗华域 $\mathrm{GF}(2^m)$](../../../references/fan-6/#section-i) · PDF 第 501 页
- [《通信原理》第 6 版 附录 J 英文缩写名词对照表](../../../references/fan-6/#section-j) · PDF 第 502 页
- [《通信原理》第 6 版 附录 K 部分习题答案](../../../references/fan-6/#section-k) · PDF 第 506 页
- [Digital Communications, 5th ed. 附录 A Matrices](../../../references/proakis/#section-a) · PDF 第 1104 页
- [Digital Communications, 5th ed. 附录 B Error Probability for Multichannel Binary Signals](../../../references/proakis/#section-b) · PDF 第 1109 页
- [Digital Communications, 5th ed. 附录 C Error Probabilities for Adaptive Reception of M-Phase Signals](../../../references/proakis/#section-c) · PDF 第 1115 页
- [Digital Communications, 5th ed. 附录 D Square Root Factorization](../../../references/proakis/#section-d) · PDF 第 1126 页
