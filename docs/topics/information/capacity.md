---
title: "信道容量、可靠性函数与截止速率"
description: "容量是允许任意低错误率的理论阈值。选具体编码或限定时延后，还要看可达到的误差率。"
lesson: "capacity"
---

# 信道容量、可靠性函数与截止速率

容量是允许任意低错误率的理论阈值。选具体编码或限定时延后，还要看可达到的误差率。

<aside class="reading-note">

**第一遍怎么读**

先比较会翻位的离散信道和带限 AWGN 信道的容量单位。可靠性函数可以第二遍学习。

</aside>

## 相关先修知识

- [带宽、截止频率与占用频谱](../../../prep/signals/bandwidth/) · 确定容量公式中的信道带宽
- [期望、方差与均方值](../../../prep/probability/moments/) · 用平均功率定义 SNR
- [条件熵、互信息与信道容量](../../../prep/information/mutual-information/) · 理解离散信道和 AWGN 信道的容量

## 离散无记忆信道

对 $P(y\mid x)$ 按输入分布最大化 $I(X;Y)$ 得容量 bit/次使用。BSC 反转概率 p 时最优输入均匀，$C=1-H_2(p)$；BEC 擦除率 ε 时为 $1-\epsilon$。

## 连续 AWGN

在平均功率约束下，高斯输入最大化输出熵，实标量每次使用容量 $\frac12\log_2(1+\mathrm{SNR})$；连续实带宽 B 上常写 $B\log_2(1+S/N)$ bit/s。

## 宽带正交构造

增大正交候选数使接收机在多个维度选择，速率和带宽约束要一起分析。AWGN 频谱效率趋零时，经典极限 $E_b/N_0\to\ln 2$（约 −1.59 dB）。

## 可靠性函数

给定容量以下的速率，研究最优错误概率随块长 n 的指数级下降。随机编码给可达到的指数，下界/上界要注明误差事件与码集合。

## Bhattacharyya、Chernoff 与截止速率

用分布重叠界成对错误概率，随机码并合后可得截止速率 $R_0$ 与误差界。$R_0$ 是特定界和顺序译码分析的重要量，一般不等于 Shannon 容量。

## 自测

BSC 的翻转率为 $\frac12$ 时容量是多少？

<details class="exercise">
<summary>查看解答</summary>

输出与输入独立，$H_2(1/2)=1$，所以 $C=0$。

</details>

## 教材对读

- [《通信原理》第 6 版 §4.6 信道容量](../../../references/fan-6/#section-4-6) · PDF 第 92 页
- [Digital Communications, 5th ed. §6.5 Channel Models and Channel Capacity](../../../references/proakis/#section-6-5) · PDF 第 373 页
- [Digital Communications, 5th ed. §6.6 Achieving Channel Capacity with Orthogonal Signals](../../../references/proakis/#section-6-6) · PDF 第 386 页
- [Digital Communications, 5th ed. §6.7 The Channel Reliability Function](../../../references/proakis/#section-6-7) · PDF 第 388 页
- [Digital Communications, 5th ed. §6.8 The Channel Cutoff Rate](../../../references/proakis/#section-6-8) · PDF 第 390 页
