---
title: "载波相位、频偏与符号定时"
description: "同步估计的是接收机的参考参数。相位偏了会旋转星座，定时偏了会把错误时刻的波形送去判决。"
lesson: "synchronization"
---

# 载波相位、频偏与符号定时

同步估计的是接收机的参考参数。相位偏了会旋转星座，定时偏了会把错误时刻的波形送去判决。

## 相关先修知识

- [互相关、自相关与时延](../../../prep/probability/cross-correlation/) · 扫时延寻找训练序列

## 估计似然

在模型 $r=s(\theta,\tau)+n$ 下比较候选参数的 $p(r\mid\theta,\tau)$。已知导频时直接相关；未知数据时对数据符号求和或采用近似，再对参数求最大值。

## 载波 ML、PLL 与导频

已知信号时，相关和的相角是常见相位估计。PLL 由鉴相器、环路滤波和受控振荡器构成，环路带宽在噪声过滤和跟踪速度之间折中。

## 判决导向与非数据辅助

判决导向环用已判符号取出相位误差，低 SNR 时易误锁或误判传播。MPSK 可用 M 次幂消除调制相位，但产生 $\frac{2\pi}{M}$ 周期的相位模糊，可用导频或差分编码解决。

## 码元同步

外同步传时钟，内同步从波形估计。匹配滤波、早迟门或非数据辅助定时误差检测把偏差转换为反向调节量，插值与环路恢复合适采样时刻。

## 联合估计与性能

相位与定时可能在似然中耦合，联合搜索精度高但成本大。区分粗捕获与细跟踪；大样本 ML 可接近 Cramér–Rao 下界，低 SNR、歧义未消除或门限区时未必达到。

## 自测

恒定初相与频偏对一帧星座分别有什么影响？

<details class="exercise">
<summary>查看解答</summary>

恒定初相把整帧共同旋转；频偏使旋转逐符号累加，长帧可能转过多个角区。

</details>

## 教材对读

- [《通信原理》第 6 版 §13.1 概述](../../../references/fan-6/#section-13-1) · PDF 第 418 页
- [《通信原理》第 6 版 §13.2 载波同步](../../../references/fan-6/#section-13-2) · PDF 第 419 页
- [《通信原理》第 6 版 §13.3 码元同步](../../../references/fan-6/#section-13-3) · PDF 第 426 页
- [Digital Communications, 5th ed. §5.1 Signal Parameter Estimation](../../../references/proakis/#section-5-1) · PDF 第 309 页
- [Digital Communications, 5th ed. §5.2 Carrier Phase Estimation](../../../references/proakis/#section-5-2) · PDF 第 314 页
- [Digital Communications, 5th ed. §5.3 Symbol Timing Estimation](../../../references/proakis/#section-5-3) · PDF 第 334 页
- [Digital Communications, 5th ed. §5.4 Joint Estimation of Carrier Phase and Symbol Timing](../../../references/proakis/#section-5-4) · PDF 第 340 页
- [Digital Communications, 5th ed. §5.5 Performance Characteristics of ML Estimators](../../../references/proakis/#section-5-5) · PDF 第 342 页

## 配套实验

- [用启蒙实验验证相位旋转不变性](../../../lab/#features)
