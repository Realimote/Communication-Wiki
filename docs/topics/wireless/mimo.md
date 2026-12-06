---
title: "MIMO 信道、检测与容量"
description: "把多个天线之间的耦合写成矩阵。秩决定能用几条空间通路，奇异值决定这些通路是否足够可靠。"
lesson: "mimo"
---

# MIMO 信道、检测与容量

把多个天线之间的耦合写成矩阵。秩决定能用几条空间通路，奇异值决定这些通路是否足够可靠。

## 信道矩阵

平坦慢衰落写 $y=Hx+n$；每列是一个发射天线到各接收天线的空间响应。选择性信道用矩阵抽头卷积，可结合 OFDM 在每个频点使用 $H_k$。

## 检测方法

ML 联合枚举候选向量，以最小欧氏度量判决。ZF 用伪逆消除空间串扰，小奇异值会放大噪声；MMSE 正则化以权衡噪声与干扰。SIC 可按可靠度排序逐层检测。

## SVD 与条件数

$H=U\Sigma V^\mathrm{H}$，输入投影到 V，接收用 $U^\mathrm{H}$ 梳理互相正交的特征子信道。奇异值比值为条件数，反映逆问题对扰动的敏感度。

## 确定性容量

给定输入协方差 Q 和白噪声，容量式由 $\log_2\det\!\left(I+\frac{HQH^\mathrm{H}}{N_0}\right)$ 给出。发端知道信道时可沿奇异方向注水；只有统计信息时应按统计模型与功率约束选择 Q。

## 随机 MIMO 的容量

快速变或长编码跨多状态时看 log-det 的期望；块不变时用瞬时容量分布与中断概率。发送端 CSI、接收端 CSI、天线关联都会影响结论。

## 对角 MIMO 算例

$H=\operatorname{diag}(2,1)$，噪声功率为 1，每路输入功率 1 时容量为 $\log_2 5+\log_2 2=\log_2 10$。若发端知道 H，可对噪声底 1/4、1 注水。

## 自测

2 发 2 收的 H 两列完全相同，最多有几个独立空间流？

<details class="exercise">
<summary>查看解答</summary>

秩为 1，最多一个独立空间方向。

</details>

## 教材对读

- [Digital Communications, 5th ed. §15.1 Channel Models for Multiple-Antenna Systems](../../../references/proakis/#section-15-1) · PDF 第 985 页
- [Digital Communications, 5th ed. §15.2 Capacity of MIMO Channels](../../../references/proakis/#section-15-2) · PDF 第 1000 页
- [Digital Communications, 5th ed. §A.1 Eigenvalues and Eigenvectors of a Matrix](../../../references/proakis/#section-a-1) · PDF 第 1105 页
- [Digital Communications, 5th ed. §A.2 Singular-Value Decomposition](../../../references/proakis/#section-a-2) · PDF 第 1106 页
- [Digital Communications, 5th ed. §A.3 Matrix Norm and Condition Number](../../../references/proakis/#section-a-3) · PDF 第 1107 页
- [Digital Communications, 5th ed. §A.4 The Moore–Penrose Pseudoinverse](../../../references/proakis/#section-a-4) · PDF 第 1107 页
