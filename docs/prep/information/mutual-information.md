---
title: "条件熵、互信息与信道容量"
description: "收到 Y 后，你对发送的 X 还剩多少不确定性？互信息描述平均消除的部分，容量说明可可靠通信的速率上限。"
lesson: "prep-mutual-information"
---

# 条件熵、互信息与信道容量

收到 Y 后，你对发送的 X 还剩多少不确定性？互信息描述平均消除的部分，容量说明可可靠通信的速率上限。

## 这节课用到

- [自信息、熵与信源编码](../entropy/)
- [带宽、截止频率与占用频谱](../../signals/bandwidth/)
- [白噪声、高斯白噪声与 AWGN](../../probability/white-noise/)

## 先读离散信道

$H(X\mid Y)$ 是针对每个收到的 y 计算 X 的条件分布的熵，再按 y 出现的概率平均。互信息 $I(X;Y)=H(X)-H(X\mid Y)$。知道输出后若能确定输入，条件熵为 0。若输出与输入独立，互信息为 0。

$$
\begin{aligned}
H(X\mid Y) &= \sum_y p(y)H(X\mid Y=y) \\
C &= \max_{p(x)} I(X;Y) \quad \text{（离散无记忆信道，bit/次使用）}
\end{aligned}
$$

## 算会翻位的信道

若发送 0、1 等概，接收端独立地以相同概率 p 翻位，看到任一输出后，发送等于该输出的概率为 $1-p$，另一种为 p。于是 $H(X\mid Y)=H_2(p)$，而 $H(X)=1$。对于这个对称信道，等概输入达到容量 $1-H_2(p)$。

$$
H_2(p) = -p\log_2 p -(1-p)\log_2(1-p)
$$

## 读带宽和功率一起出现的公式

对带宽 B、接收端带内信噪比为 $S/N$ 的带限 AWGN 信道，香农公式给出 $C=B\log_2(1+S/N)$ bit/s。代入的是线性功率比。它描述理想模型下用足够长、合适的编码可逼近的可靠速率。实际码长、调制和开销会影响可用速率。

$$
B = 3\,\mathrm{kHz},\quad S/N = 7 \quad \Longrightarrow \quad C = 3000\log_2 8 = 9000\,\mathrm{bit/s}
$$

## 自测

等概输入的翻位信道在 $p=0$ 和 $p=\frac12$ 时，互信息各是多少？

<details class="exercise">
<summary>查看解答</summary>

$p=0$ 时收到的就是发送值，互信息 1 bit/次。$p=\frac12$ 时输出等概率且与输入无关，互信息为 0。

</details>

## 在通信原理中用到

- [熵、信源编码与率失真](../../../topics/information/information/) · 从熵走到信源与重构之间的互信息
- [信道容量、可靠性函数与截止速率](../../../topics/information/capacity/) · 理解离散信道和 AWGN 信道的容量
- [传输媒介、信道模型与链路预算](../../../topics/signals/channels/) · 联系信道转移概率与信噪比
