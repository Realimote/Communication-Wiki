---
title: "传输媒介、信道模型与链路预算"
description: "物理链路解释损伤为什么出现。数学模型决定接下来该用最小距离判决、均衡、同步还是分集。"
lesson: "channels"
---

# 传输媒介、信道模型与链路预算

物理链路解释损伤为什么出现。数学模型决定接下来该用最小距离判决、均衡、同步还是分集。

## 相关先修知识

- [卷积与延迟副本相加](../../../prep/signals/convolution/) · 看懂 $y=h*x+n$ 的信道模型
- [线性时不变系统与冲激响应](../../../prep/signals/lti/) · 判断何时可用固定的冲激响应
- [白噪声、高斯白噪声与 AWGN](../../../prep/probability/white-noise/) · 把接收端热噪声写进链路模型
- [条件熵、互信息与信道容量](../../../prep/information/mutual-information/) · 联系信道转移概率与信噪比

## 有线和无线媒介

双绞线、同轴与光纤的衰减及色散机制不同。无线传播涉及直射、反射、绕射和散射；路径损耗刻画长尺度能量变化，多径叠加引起小尺度衰落。

## 调制信道和编码信道

波形模型用增益或滤波器加噪声，如 $y=h*x+n$；时间变化信道用 $h(t,\tau)$。编码信道直接写条件概率 $P(y\mid x)$，例如 BSC 以概率 p 反转一位，不保留软判决可靠度。

## 恒参与随参

稳定幅频不平坦或群时延变化引起幅形失真和 ISI；时变增益、时变时延产生衰落和多普勒。区分热噪声、脉冲噪声、串扰和干扰，再选择分布。

## 链路预算

以 dB 单位将发射功率、天线增益、传播损耗、电缆损耗相加减得到接收功率。热噪声近似 $kTB$，接收机噪声系数以相同基准加入预算；BER 还需按带宽与比特率换到 $E_b/N_0$。

## 再生中继

再生把每段波形检测成离散符号后重新发送，能抑制连续噪声累积。某级判错仍可能传下去；多级很小、独立的错误率常用各级之和作一阶近似。

## 噪声带宽和余量

实际滤波器应以等效噪声带宽估算输出噪声；衰落余量对应允许的中断概率。自由空间模型只是链路预算中的参考，环境模型可给不同损耗。

## 自测

接收 −85 dBm、噪声 −100 dBm，接收功率 SNR 是多少？

<details class="exercise">
<summary>查看解答</summary>

同一单位取差为 15 dB。要对应教材的 $E_b/N_0$，还需带宽与比特率。

</details>

## 教材对读

- [《通信原理》第 6 版 §4.1 无线信道](../../../references/fan-6/#section-4-1) · PDF 第 79 页
- [《通信原理》第 6 版 §4.2 有线信道](../../../references/fan-6/#section-4-2) · PDF 第 83 页
- [《通信原理》第 6 版 §4.3 信道的数学模型](../../../references/fan-6/#section-4-3) · PDF 第 85 页
- [《通信原理》第 6 版 §4.4 信道特性对信号传输的影响](../../../references/fan-6/#section-4-4) · PDF 第 87 页
- [《通信原理》第 6 版 §4.5 信道中的噪声](../../../references/fan-6/#section-4-5) · PDF 第 91 页
- [Digital Communications, 5th ed. §1.2 Communication Channels and Their Characteristics](../../../references/proakis/#section-1-2) · PDF 第 22 页
- [Digital Communications, 5th ed. §1.3 Mathematical Models for Communication Channels](../../../references/proakis/#section-1-3) · PDF 第 29 页
- [Digital Communications, 5th ed. §4.10 Performance Analysis for Wireline and Radio Communication Systems](../../../references/proakis/#section-4-10) · PDF 第 278 页
