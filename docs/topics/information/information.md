---
title: "熵、信源编码与率失真"
description: "熵和互信息研究概率模型能传递多少信息。写明随机变量、字母表、对数底和失真定义。"
lesson: "information"
---

# 熵、信源编码与率失真

熵和互信息研究概率模型能传递多少信息。写明随机变量、字母表、对数底和失真定义。

<aside class="reading-note">

**第一遍怎么读**

先算离散信源的熵和一个前缀码的平均长度。率失真可以第二遍学习。

</aside>

## 相关先修知识

- [事件、概率与随机变量](../../../prep/probability/random-variable/) · 把信源写成有概率的符号集合
- [自信息、熵与信源编码](../../../prep/information/entropy/) · 理解无损压缩和率失真的出发点
- [条件熵、互信息与信道容量](../../../prep/information/mutual-information/) · 从熵走到信源与重构之间的互信息

## 信源模型与熵率

无记忆源的块熵随长度线性增长；有记忆源需按条件熵或稳态转移平均求每符号熵率。关联意味着已知历史后不确定性降低。

## 链式法则与互信息

$H(X,Y)=H(X)+H(Y\mid X)$，$I(X;Y)=H(X)-H(X\mid Y)$，也等于联合分布到边缘乘积分布的相对熵。独立时 $I=0$；确定可逆映射保留信息。

## 无损压缩

唯一可译编码的平均长度受熵下界限制。Huffman 每步合并最小概率两节点，得最优二元前缀码之一；块编码或算术编码可让每符号平均长度逼近熵率。

## 连续变量

微分熵 $h(X)=-\int p(x)\log_2 p(x)\,dx$ 依赖量纲，改变尺度会加常数，可能为负；由密度比定义的互信息保持对可逆坐标变换不变。给定方差高斯分布最大化微分熵。

## 率失真

允许平均失真 D 时，$R(D)$ 在满足失真约束的重构条件分布中最小化 $I(X;\hat X)$。无记忆高斯、均方误差下得到 $R(D)=\frac12\log_2\!\left(\frac{\sigma^2}{D}\right)$，$D\ge \sigma^2$ 则为零。

## 自测

公平独立比特源和 $P(1)=0.1$ 的独立源，哪个更易无损压缩？

<details class="exercise">
<summary>查看解答</summary>

偏置源。其二元熵小于 1 bit/符号，可以利用常见符号出现概率更高这一事实。

</details>

## 教材对读

- [《通信原理》第 6 版 §1.4 信息及其度量](../../../references/fan-6/#section-1-4) · PDF 第 24 页
- [Digital Communications, 5th ed. §6.1 Mathematical Models for Information Sources](../../../references/proakis/#section-6-1) · PDF 第 350 页
- [Digital Communications, 5th ed. §6.2 A Logarithmic Measure of Information](../../../references/proakis/#section-6-2) · PDF 第 351 页
- [Digital Communications, 5th ed. §6.3 Lossless Coding of Information Sources](../../../references/proakis/#section-6-3) · PDF 第 354 页
- [Digital Communications, 5th ed. §6.4 Lossy Data Compression](../../../references/proakis/#section-6-4) · PDF 第 367 页
- [Digital Communications, 5th ed. §6.4–1 Entropy and Mutual Information for Continuous Random Variables](../../../references/proakis/#section-6-4-1) · PDF 第 367 页
