---
title: "通信系统与性能指标"
description: "零基础第一遍先跟着一位比特走，认清信源、发射机、信道和接收机。读完这节就可以开始补波形与频谱。"
lesson: "system"
---

# 通信系统与性能指标

零基础第一遍先跟着一位比特走，认清信源、发射机、信道和接收机。读完这节就可以开始补波形与频谱。

<aside class="reading-note">

**第一遍怎么读**

先读比特怎样变成脉冲、怎样被判错，做完自测就可以开始先修。熵和频谱效率会在后面的阶段用到。

</aside>

## 相关先修知识

- [带宽、截止频率与占用频谱](../../../prep/signals/bandwidth/) · 用 bit/s/Hz 比较频谱效率
- [自信息、熵与信源编码](../../../prep/information/entropy/) · 看懂通信系统里的信息量

## 跟一位比特走完链路

假设发送 1 时发一个短正电压脉冲，发送 0 时发一个短负电压脉冲。脉冲经过信道会衰减，还会叠加噪声。接收机选一个时刻读电压，正值判为 1，负值判为 0。原本的正脉冲如果被噪声推到负值，就发生一次误码。后面的先修课会解释怎么表示波形、怎么选择读取时刻、怎么计算出错概率。

## 功能模块

信源产生消息，信源编码压缩其表示，信道编码加受控冗余，调制把符号映射到可传输波形。接收侧依次同步、检测、译码、重构。在分析某一级时要明确接口。

## 模拟与数字

模拟调制的消息参数连续；数字链路用有限状态的符号承载信息，判决和再生能避免每一段平滑噪声都原样累积。数字化会增加采样、量化、同步等环节。

## 通信方式

单工只沿一个方向，半双工轮流双向，全双工可同时双向。并行发送需要多条有效信道，串行发送按时序排列；基带直传与频带传输以是否搬移到载波附近区分。

## 信息量

事件越罕见，自信息越大；平均自信息是熵。固定长度的二进制表示与平均可压缩长度是不同的设计量。

<pre class="equation">I(x) = −log₂ p(x)；H(X) = Σ p(x) I(x)</pre>

## 速度、效率、可靠性

每符号 b 个比特时，未编码比特率 Rᵦ = bRₛ；码率 r 时净信息率还要乘 r，再扣除导频和帧开销。频谱效率用净 bit/s 除带宽 Hz，错误率必须说明分母是比特、符号还是帧。

## 历史线索

从形状固定、逐级再生的数字脉冲，到几何信号空间、误差控制编码和多天线；每一步分别处理噪声积累、判决、可靠性及带宽利用。

## 自测

发送 1 时发出 +1 V 的脉冲。若读取时叠加 −1.3 V 的噪声，接收机按正负判决会得到哪一位？

<details class="exercise">
<summary>查看解答</summary>

读到 −0.3 V，会判成 0。这一次发送 1 却判成 0，属于误码。

</details>

## 教材对读

- [《通信原理》第 6 版 §1.1 通信的基本概念](../../../references/fan-6/#section-1-1) · PDF 第 15 页
- [《通信原理》第 6 版 §1.2 通信系统的组成](../../../references/fan-6/#section-1-2) · PDF 第 16 页
- [《通信原理》第 6 版 §1.3 通信系统分类与通信方式](../../../references/fan-6/#section-1-3) · PDF 第 20 页
- [《通信原理》第 6 版 §1.4 信息及其度量](../../../references/fan-6/#section-1-4) · PDF 第 24 页
- [《通信原理》第 6 版 §1.5 通信系统主要性能指标](../../../references/fan-6/#section-1-5) · PDF 第 26 页
- [Digital Communications, 5th ed. §1.1 Elements of a Digital Communication System](../../../references/proakis/#section-1-1) · PDF 第 20 页
- [Digital Communications, 5th ed. §1.4 A Historical Perspective in the Development of Digital Communications](../../../references/proakis/#section-1-4) · PDF 第 31 页
- [Digital Communications, 5th ed. §1.5 Overview of the Book](../../../references/proakis/#section-1-5) · PDF 第 34 页

## 配套实验

- [启蒙手册的比特、符号与帧](../../../lab/#guide)
