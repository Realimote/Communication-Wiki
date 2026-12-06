---
title: "遍历容量、中断容量与衰落编码"
description: "同一平均 SNR 下，编码能否跨过不同信道状态，决定用长期平均容量还是中断概率来描述。"
lesson: "fading-capacity"
---

# 遍历容量、中断容量与衰落编码

同一平均 SNR 下，编码能否跨过不同信道状态，决定用长期平均容量还是中断概率来描述。

## 有状态信道

有限状态模型把增益量化成状态并规定转移。容量分析要说明接收、发送端掌握多少 CSI、是否有反馈以及状态更新速度。

## 遍历容量

长码字跨越足够多的状态时，接收端已知 CSI、发端等功率，复平坦信道 $C=\mathbb{E}[\log_2(1+\gamma |h|^2)]$；发端知道状态时可在时间上优化功率。

## 中断容量

准静态时一次码字可能恰逢深衰落，给定目标 R，以 $P(\log_2(1+\gamma |h|^2)<R)$ 描述中断；按允许中断概率反推出速率。Rayleigh 的瞬时功率指数分布，可直接积分。

## 充分交织与距离

交织使码字的有效误差事件分布在多个独立衰落状态。多样性取决于错误点涉及多少独立状态，编码增益还取决于距离积和权谱。软/硬判决在可靠信息保留上不同。

## TCM、MTCM 与 BICM

TCM 联合网格和星座；MTCM 每次转移输出多个信号；BICM 在编码比特与星座映射间交织，接收端按位聚合软度量。设计要考虑 Rayleigh 下的分集和距离，而非仅看 AWGN 最近邻。

## 频域编码和截止速率

对多载波用频率交织及块码、卷积码、恒重码或串接码提高跨频分集。分析软/硬判决的成对误差与码重分布；有接收 CSI 时可通过对衰落状态平均的重叠系数求截止率。

## Rayleigh 中断概率

若 $|h|^2$ 是均值为 1 的指数变量，瞬时容量低于 R 等价于 $|h|^2<\frac{2^R-1}{\gamma}$。因此 $P_{\mathrm{out}}=1-\exp\!\left(-\frac{2^R-1}{\gamma}\right)$，γ 为线性平均 SNR。

## 分集与码重的联系

充分交织后，跨 L 个独立 Rayleigh 状态的成对误差，高 SNR 下常按 $\gamma^{-L}$ 衰减。分支数相同的错误路径则进一步比较距离积、事件数量和码率。

## 自测

一条低速衰落链路的码字短于相干时间。要控制某一包掉线的概率，应先看哪种容量？

<details class="exercise">
<summary>查看解答</summary>

看给定允许中断概率的速率，而平均遍历容量需要跨多个状态的长编码假设。

</details>

## 教材对读

- [Digital Communications, 5th ed. §14.1 Capacity of Fading Channels](../../../references/proakis/#section-14-1) · PDF 第 919 页
- [Digital Communications, 5th ed. §14.2 Ergodic and Outage Capacity](../../../references/proakis/#section-14-2) · PDF 第 924 页
- [Digital Communications, 5th ed. §14.3 Coding for Fading Channels](../../../references/proakis/#section-14-3) · PDF 第 937 页
- [Digital Communications, 5th ed. §14.4 Performance of Coded Systems In Fading Channels](../../../references/proakis/#section-14-4) · PDF 第 938 页
- [Digital Communications, 5th ed. §14.5 Trellis-Coded Modulation for Fading Channels](../../../references/proakis/#section-14-5) · PDF 第 948 页
- [Digital Communications, 5th ed. §14.6 Bit-Interleaved Coded Modulation](../../../references/proakis/#section-14-6) · PDF 第 955 页
- [Digital Communications, 5th ed. §14.7 Coding in the Frequency Domain](../../../references/proakis/#section-14-7) · PDF 第 961 页
- [Digital Communications, 5th ed. §14.8 The Channel Cutoff Rate for Fading Channels](../../../references/proakis/#section-14-8) · PDF 第 976 页
