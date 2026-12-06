---
title: "数字基带、Nyquist 准则与眼图"
description: "在正确抽样时刻，当前符号应该能独立读出。带限脉冲不可能同时在时间上严格只占一个符号间隔。"
lesson: "baseband"
---

# 数字基带、Nyquist 准则与眼图

在正确抽样时刻，当前符号应该能独立读出。带限脉冲不可能同时在时间上严格只占一个符号间隔。

## 相关先修知识

- [卷积与延迟副本相加](../../../prep/signals/convolution/) · 从延迟抽头理解符号间干扰
- [线性时不变系统与冲激响应](../../../prep/signals/lti/) · 把发端、信道与收端滤波器串起来
- [带宽、截止频率与占用频谱](../../../prep/signals/bandwidth/) · 区分脉冲谱宽与符号率
- [采样定理、混叠与理想重建](../../../prep/signals/sampling-theorem/) · 区分波形采样与符号抽样的 Nyquist 条件

## 级联脉冲与 ISI

发射滤波、信道、接收滤波串联为 $g(t)$，采样 $r_k=\sum_m a_{k-m}g(mT)+n_k$。$m\ne 0$ 的项是码间串扰，即使没有噪声也存在。

## Nyquist 零 ISI

要求 $g(0)=1$，$g(mT)=0$（非零整数 m），等价于频域各个以 $1/T$ 为间隔的谱副本叠加为常数 T。仅满足足够带宽不能保证脉冲符合条件。

## 升余弦与根升余弦

升余弦滚降 α 的基带单边宽约 (1+α)/(2T)。发、收常各取根升余弦，整体为升余弦；单独一个根升余弦通常不具有同样的整数时刻零点。

## 受控 ISI

双二进制等部分响应主动保留已知抽头，例如 $H(D)=1+D$。可按状态做序列检测，或先做适当预编码，减弱误差传播。取样电平增多是设计的一部分。

## 失真与眼图

眼图叠加多段符号间隔。眼高反映噪声裕量，眼宽反映时钟偏差容忍度，斜率与抖动有关；眼合拢可能由 ISI、噪声或定时偏差共同造成。

## 从两个抽头看 ISI

取抽头 $[1,0.4]$，当前 +1、上一符号 −1 时无噪采样为 0.6；上一符号为 +1 时是 1.4。相同当前符号的采样点到门限的距离不同，因此条件误判概率不同。

## 自测

符号率 1 MBd、滚降 0.25，理想复基带谱从 −B 到 B 的单边 B 是多少？

<details class="exercise">
<summary>查看解答</summary>

$B=\frac{(1+0.25)\times 1\,\mathrm{MHz}}{2}=625\,\mathrm{kHz}$；双边谱区间宽 1.25 MHz。

</details>

## 教材对读

- [《通信原理》第 6 版 §6.3 数字基带信号传输与码间串扰](../../../references/fan-6/#section-6-3) · PDF 第 158 页
- [《通信原理》第 6 版 §6.4 无码间串扰的基带传输特性](../../../references/fan-6/#section-6-4) · PDF 第 161 页
- [《通信原理》第 6 版 §6.6 眼图](../../../references/fan-6/#section-6-6) · PDF 第 170 页
- [《通信原理》第 6 版 §6.7 部分响应和时域均衡](../../../references/fan-6/#section-6-7) · PDF 第 172 页
- [《通信原理》第 6 版 §6.7.1 部分响应系统](../../../references/fan-6/#section-6-7-1) · PDF 第 172 页
- [Digital Communications, 5th ed. §9.1 Characterization of Band-Limited Channels](../../../references/proakis/#section-9-1) · PDF 第 617 页
- [Digital Communications, 5th ed. §9.2 Signal Design for Band-Limited Channels](../../../references/proakis/#section-9-2) · PDF 第 621 页
