---
title: "循环码、BCH、RS 与突发错误"
description: "循环移位仍合法，使码字可改写为多项式，并用生成多项式实现编码和求伴随式。"
lesson: "cyclic"
---

# 循环码、BCH、RS 与突发错误

循环移位仍合法，使码字可改写为多项式，并用生成多项式实现编码和求伴随式。

## 循环码代数

长度 n 的位组对应次数小于 $n$ 的多项式，循环移位对应乘 x 后模 $x^n-1$。生成多项式 $g(x)$ 整除 $x^n-1$，合法码字为 g 的倍数。

## 系统编码与译码

给消息乘 $x^{n-k}$，再减去除 g 的余数，得到前面保留消息、整体可整除的码字。移位寄存器可实现模除，余数给错误伴随式。缩短可省固定为零的信息坐标。

## BCH 设计

挑选扩域中连续若干根，使所得生成多项式由相应最小多项式合成。连续根数给设计最小距离下界。译码据伴随式求误差定位多项式，再用 Chien 搜索找位置。

## RS 码

在 $\mathrm{GF}(q)$ 上以较大字母为单位，常按在互异域元素上的低阶多项式取值构造。经典 RS 达 $d_{\min}=n-k+1$，t 个错误和 e 个擦除可在 $2t+e\le n-k$ 的条件下保证恢复。

## 突发与交织

突发可集中打坏相邻比特，交织让同一突发分散到不同码字。RS 以符号而非比特计错，对同一符号内部的多位翻转仍可能只记一个符号错。

## 积码与串接码

积码给矩阵行列各施一层码，距离可为分量距离之积。串接码常让内码处理信道判决，外码处理残留错误；分析有效码率、误差传播、交织和延迟。

## BCH 从伴随式到位置

先算 $S_j=r(\alpha^j)$，由其递推求低次数的误差定位多项式，再用 Chien 搜索遍历候选位置。二元码在定位点翻位，非二元 RS 还要求错误幅值。

## 自测

$\mathrm{RS}(255,223)$ 有 32 个校验符号。已知 8 个擦除时，保证还可纠几个未知符号错？

<details class="exercise">
<summary>查看解答</summary>

$2t+8\le 32$，所以最多 12 个未知错。

</details>

## 教材对读

- [《通信原理》第 6 版 §11.6 循环码](../../../references/fan-6/#section-11-6) · PDF 第 354 页
- [《通信原理》第 6 版 附录 I 伽罗华域 $\mathrm{GF}(2^m)$](../../../references/fan-6/#section-i) · PDF 第 501 页
- [Digital Communications, 5th ed. §7.9 Cyclic Codes](../../../references/proakis/#section-7-9) · PDF 第 466 页
- [Digital Communications, 5th ed. §7.10 Bose-Chaudhuri-Hocquenghem (BCH) Codes](../../../references/proakis/#section-7-10) · PDF 第 482 页
- [Digital Communications, 5th ed. §7.11 Reed-Solomon Codes](../../../references/proakis/#section-7-11) · PDF 第 490 页
- [Digital Communications, 5th ed. §7.12 Coding for Channels with Burst Errors](../../../references/proakis/#section-7-12) · PDF 第 494 页
- [Digital Communications, 5th ed. §7.13 Combining Codes](../../../references/proakis/#section-7-13) · PDF 第 496 页
