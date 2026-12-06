---
title: "并行信道容量、比特装载与峰均比"
description: "把频率选择性信道近似为多个小频段，按每段增益和噪声分配功率、比特和编码保护。"
lesson: "allocation"
---

# 并行信道容量、比特装载与峰均比

把频率选择性信道近似为多个小频段，按每段增益和噪声分配功率、比特和编码保护。

## 频率选择性线性通道容量

独立复子信道在各自 $\mathrm{SNR}_k$ 下贡献 $\log_2(1+\mathrm{SNR}_k)$。连续频率时按 PSD 做积分、受总功率约束；对实带通/复基带使用相容的带宽口径。

## 注水

令等效噪声底为 $\frac{N_k}{|H_k|^2}$，则最优分配 $P_k=\left(\mu-\frac{N_k}{|H_k|^2}\right)^+$，水位 μ 由总功率决定。较差频点可能分得零功率。

## 整数比特装载

实际星座只有离散阶数，按目标误差率留 SNR 缺口，逐步给增加 1 位所需额外功率最少的子信道分配比特；受硬件限制时还需上限。

## 峰均比 PAPR

多个载波瞬时同相会产生峰值。放大器留回退避免饱和，削峰会引入带内误差和带外辐射，需对 EVM、功耗和谱进行权衡。

## 编码与交织

对不同深衰落频点交织，把数据和软可靠度散开，帮助译码。子载波间若强相关，跨少量近邻频点不会自动获得充分频率分集。

## 两频点注水

等效噪声底为 1、4，总功率为 5。两频点同时启用时 $2\mu -5=5$，水位 $\mu =5$，分配为 4、1。若总功率仅为 2，水位 3，第二个频点不启用。

## 自测

等功率下两个子载波，一个增益很小且噪声很大，注水一定给它功率吗？

<details class="exercise">
<summary>查看解答</summary>

不一定。若等效噪声底高于水位，最优解不给它功率。

</details>

## 教材对读

- [Digital Communications, 5th ed. §11.2–2 Capacity of a Nonideal Linear Filter Channel](../../../references/proakis/#section-11-2-2) · PDF 第 763 页
- [Digital Communications, 5th ed. §11.2–7 Bit and Power Allocation in Multicarrier Modulation](../../../references/proakis/#section-11-2-7) · PDF 第 773 页
- [Digital Communications, 5th ed. §11.2–8 Peak-to-Average Ratio in Multicarrier Modulation](../../../references/proakis/#section-11-2-8) · PDF 第 776 页
- [Digital Communications, 5th ed. §11.2–9 Channel Coding Considerations in Multicarrier Modulation](../../../references/proakis/#section-11-2-9) · PDF 第 778 页
