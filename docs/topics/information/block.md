---
title: "分组码、伴随式、典型码与距离界"
description: "编码把合法输出限制在离散集合里，让信道扰动更容易被纠正。距离、码率和复杂度相互制约。"
lesson: "block"
---

# 分组码、伴随式、典型码与距离界

编码把合法输出限制在离散集合里，让信道扰动更容易被纠正。距离、码率和复杂度相互制约。

## 有限域与线性空间

$\mathrm{GF}(p^m)$ 有 $p^m$ 个元素，二元域加法是 XOR。对扩域用多项式模不可约多项式；向量空间上的线性分组码是 $\mathrm{GF}(q)^n$ 的 k 维子空间。

## 生成矩阵与校验矩阵

行消息乘 G 得码字，合法码字满足 $Hc^{\mathsf T}=0$；伴随式 $Hr^{\mathsf T}$ 等于错误向量的伴随式。系统码形式便于直接读取信息位。

## 距离与性能

最小 Hamming 距离 dmin 决定最多保证检出 dmin−1 个错和纠正 ⌊(dmin−1)/2⌋ 个错。线性码的最小距离等于最小非零重量，重量枚举可结合成对误差给界。

## 简单实用码

单奇偶可检奇数个错；二维校验可定位单错；恒比码以固定 1 的个数检查；正反码通过成对传输原码或反码作一致性检验。重复码多数表决提高可靠性但降码率。

## 典型码族

Hamming 码用所有非零校验列定位一错；m 序列相关的线性码可用移位结构生成；Hadamard 对应正交行，Reed–Muller 用布尔多项式阶数定结构；Golay 在短码长提供较大距离。

## 硬判决与软判决

硬判决先变成符号再按 Hamming 距离或伴随式译码；软判决保留对数似然/欧氏距离。比较错误概率时分清码字错与信息位错。

## 码参数边界与修改

Singleton 删坐标限制距离；Hamming 用球形打包；Plotkin 用平均距离，Elias/MRRW 进一步收紧界，Gilbert–Varshamov 给存在性下界。缩短、穿孔、扩展、扩充和删码字分别改变长度、维数或距离。

## Hamming 码怎么构造

取 $n=2^m-1$，H 的列恰是所有非零 m 位向量。单错的伴随式等于该位置的列，因而可唯一定位。

## Reed–Muller 与典型短码

$\mathrm{RM}(r,m)$ 是 m 变量、次数不超过 $r$ 的二元多项式在 $2^m$ 个输入点的求值，$d_{\min}=2^{m-r}$。二元单纯形码是 Hamming 的对偶，非零字等重。二元 $\mathrm{Golay}(23,12,7)$ 可纠三位，扩展为 $(24,12,8)$。

## 距离界怎么用

Singleton 给 $d\le n-k+1$；二元 Hamming 界要求 $2^k \sum_{i=0}^t\binom{n}{i}\le 2^n$。参数不等式能排除某些码的存在，但实际编译码器仍需另行构造。

## 自测

$(7,4)$ Hamming 码的 $d_{\min}=3$，保证纠几位、检几位？

<details class="exercise">
<summary>查看解答</summary>

分别可纠 1 位、检 2 位。若启用纠错，某些双错会被错误地纠为另一码字，不能把两种保证并用。

</details>

## 教材对读

- [《通信原理》第 6 版 §11.1 概述](../../../references/fan-6/#section-11-1) · PDF 第 341 页
- [《通信原理》第 6 版 §11.2 纠错编码的基本原理](../../../references/fan-6/#section-11-2) · PDF 第 344 页
- [《通信原理》第 6 版 §11.3 纠错编码的性能](../../../references/fan-6/#section-11-3) · PDF 第 347 页
- [《通信原理》第 6 版 §11.4 简单的实用码](../../../references/fan-6/#section-11-4) · PDF 第 347 页
- [《通信原理》第 6 版 §11.5 线性分组码](../../../references/fan-6/#section-11-5) · PDF 第 349 页
- [Digital Communications, 5th ed. §7.1 Basic Definitions](../../../references/proakis/#section-7-1) · PDF 第 420 页
- [Digital Communications, 5th ed. §7.2 General Properties of Linear Block Codes](../../../references/proakis/#section-7-2) · PDF 第 430 页
- [Digital Communications, 5th ed. §7.3 Some Specific Linear Block Codes](../../../references/proakis/#section-7-3) · PDF 第 439 页
- [Digital Communications, 5th ed. §7.4 Optimum Soft Decision Decoding of Linear Block Codes](../../../references/proakis/#section-7-4) · PDF 第 443 页
- [Digital Communications, 5th ed. §7.5 Hard Decision Decoding of Linear Block Codes](../../../references/proakis/#section-7-5) · PDF 第 447 页
- [Digital Communications, 5th ed. §7.6 Comparison of Performance between Hard Decision and Soft Decision Decoding](../../../references/proakis/#section-7-6) · PDF 第 455 页
- [Digital Communications, 5th ed. §7.7 Bounds on Minimum Distance of Linear Block Codes](../../../references/proakis/#section-7-7) · PDF 第 459 页
- [Digital Communications, 5th ed. §7.8 Modified Linear Block Codes](../../../references/proakis/#section-7-8) · PDF 第 464 页
