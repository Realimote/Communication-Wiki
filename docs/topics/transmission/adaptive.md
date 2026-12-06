---
title: "自适应均衡、LMS、RLS 与盲均衡"
description: "固定均衡假设信道已知或不变，自适应方案用误差来更新系数。"
lesson: "adaptive"
---

# 自适应均衡、LMS、RLS 与盲均衡

固定均衡假设信道已知或不变，自适应方案用误差来更新系数。

## 相关先修知识

- [两个随机变量的协方差与相关系数](../../../prep/probability/correlation/) · 理解均衡器使用的相关矩阵

## 训练与判决引导

训练时误差用已知参考，进入跟踪阶段可用检测结果代替；误判会污染系数更新。ZF 相关更新可直接压低非主抽头，LMS 则近似 MSE 梯度。

## LMS

对 $y=w^\mathrm{H}x$，令 $e=d-y$，则 $w\leftarrow w+\mu xe^*$。小步长降低稳态超额 MSE，但收敛慢；输入协方差特征值决定不同方向速度。归一化或前置白化有助于加快收敛。

## 分数间隔与自适应信道估计

过采样抽头可加泄漏抑制漂移和病态解。对 MLSE，可直接用训练或判决估计信道抽头，再用这些抽头合成分支输出。

## RLS 与 Kalman 视角

RLS 递推最小加权平方误差，遗忘因子降低早期数据权重，矩阵逆更新计算量高于 LMS。线性预测和格型结构可逐阶更新误差与系数；快速跟踪仍要考虑数值稳定。

## 自适应 DFE 与 TCM

反馈滤波器需要可靠过去符号。TCM 时可用网格幸存路径或可靠判决服务均衡更新，避免把有记忆的编码输出当独立无编码符号。

## 盲均衡

没有训练时从似然、恒模等统计出发。恒模代价 $\mathbb{E}[(|y|^2-R)^2]$ 对 PSK 有意义；仅二阶统计可能存在相位歧义，高阶统计可提供更多信息。盲方法通常还要处理相位和延迟的不确定性。

## RLS 的关键递推

用遗忘因子 λ 和旧逆相关矩阵 P 计算 $k=\frac{Px}{\lambda+x^\mathrm{H}Px}$，以 $y=w^\mathrm{H}x$ 为约定更新 $w\leftarrow w+ke^*$ 与 $P\leftarrow\frac{P-kx^\mathrm{H}P}{\lambda}$。用适当的对角先验初始化 P。

## 自测

LMS 在快速变化的信道上跟踪太慢，直接增大步长有什么代价？

<details class="exercise">
<summary>查看解答</summary>

收敛/跟踪可能更快，但梯度噪声、稳态偏差和不稳定风险增加。

</details>

## 教材对读

- [Digital Communications, 5th ed. §10.1 Adaptive Linear Equalizer](../../../references/proakis/#section-10-1) · PDF 第 708 页
- [Digital Communications, 5th ed. §10.2 Adaptive Decision-Feedback Equalizer](../../../references/proakis/#section-10-2) · PDF 第 724 页
- [Digital Communications, 5th ed. §10.3 Adaptive Equalization of Trellis-Coded Signals](../../../references/proakis/#section-10-3) · PDF 第 725 页
- [Digital Communications, 5th ed. §10.4 Recursive Least-Squares Algorithms for Adaptive Equalization](../../../references/proakis/#section-10-4) · PDF 第 729 页
- [Digital Communications, 5th ed. §10.5 Self-Recovering (Blind) Equalization](../../../references/proakis/#section-10-5) · PDF 第 740 页
