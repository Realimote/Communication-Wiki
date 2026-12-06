---
title: "码型、脉冲成形与调制功率谱"
description: "频谱来自符号统计和脉冲形状两个环节。时域眼图与频域谱能从不同角度检查同一设计。"
lesson: "mod-spectrum"
---

# 码型、脉冲成形与调制功率谱

频谱来自符号统计和脉冲形状两个环节。时域眼图与频域谱能从不同角度检查同一设计。

## 相关先修知识

- [傅里叶变换与连续频谱](../../../prep/signals/fourier-transform/) · 从脉冲形状读频谱宽度
- [随机过程与广义平稳](../../../prep/probability/stationarity/) · 理解随机符号序列的二阶统计
- [功率谱密度 PSD](../../../prep/probability/psd/) · 比较不同脉冲成形的频带功率

## 基带码型

单极性、双极性、NRZ、RZ 的平均值和脉冲宽度不同。AMI 交替非零脉冲极性，可抑制 DC；HDB3 用受控替代处理长零串；Manchester 每位中间跳变，便于定时，带宽代价更高。

## 码型选择

交流耦合链路希望低直流，接收机时钟恢复需要足够转换。核对长连零、频谱宽度、能否查错、透明性以及实现复杂度。

## 线性调制谱

对 $x(t)=\sum_k a_k p(t-kT)$，周期平均谱为 $\frac{|P(f)|^2}{T}$ 乘符号序列的离散时间谱 $S_a(2\pi fT)$。零均值独立符号只剩常数方差；非零均值可能产生频率网格上的谱线。

## 有限记忆与 Markov 调制谱

输入不独立或相邻波形共享状态时，自相关包含邻近甚至长时差项。用状态稳态分布与多步转移概率求相关，再做傅里叶变换，而不能只套 i.i.d. 公式。

## CPFSK/CPM 的谱

对相位差的复指数取平均，例如 $\mathbb{E}\!\left[e^{j(\phi(t+\tau)-\phi(t))}\right]$，其中相位脉冲和状态转移决定衰减。连续相位和平滑成形减少突变产生的远端谱分量。

## 自测

零均值独立符号、幅值方差翻倍，脉冲不变，连续功率谱如何变？

<details class="exercise">
<summary>查看解答</summary>

整体翻倍，谱形由同一 $|P(f)|^2$ 控制。

</details>

## 教材对读

- [《通信原理》第 6 版 §6.1 数字基带信号及其频谱特性](../../../references/fan-6/#section-6-1) · PDF 第 146 页
- [《通信原理》第 6 版 §6.2 基带传输的常用码型](../../../references/fan-6/#section-6-2) · PDF 第 155 页
- [Digital Communications, 5th ed. §3.4 Power Spectrum of Digitally Modulated Signals](../../../references/proakis/#section-3-4) · PDF 第 150 页
