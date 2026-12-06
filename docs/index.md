---
title: "通信原理 Wiki"
description: "沿着一条通信链路，从比特、波形与噪声入门，再走到调制、接收和信道编码。"
---

# 通信原理 Wiki

沿着一条通信链路，从比特、波形与噪声入门，再走到调制、接收和信道编码。

从三角函数、指数、对数和定积分开始。按下面的顺序学习，遇到新概念就打开[先修知识](prep/)。想查公式或教材节号，可以直接搜索。

<div class="home-links"><a href="topics/signals/system/">开始第一课</a><a href="lab/">打开星座实验台</a></div>

## 零基础学习路线

<div data-guide-status hidden></div>

<!-- guide:start -->

### 认一遍通信链路

能顺着信源、发射机、信道、接收机讲一遍比特怎么走。

1. [通信系统与性能指标](topics/signals/system/)

### 看懂波形、频谱与采样

能解释同一个余弦为什么有两根谱线，并用采样率判断混叠。

1. [复数、复平面与相位](prep/signals/complex/)
2. [欧拉公式与复指数](prep/signals/euler/)
3. [正弦信号的复表示与 I/Q](prep/signals/sinusoids/)
4. [傅里叶级数与周期信号](prep/signals/fourier-series/)
5. [傅里叶变换与连续频谱](prep/signals/fourier-transform/)
6. [冲激函数 δ 与冲激列](prep/signals/impulse/)
7. [卷积与延迟副本相加](prep/signals/convolution/)
8. [线性时不变系统与冲激响应](prep/signals/lti/)
9. [频率响应的幅度与相位](prep/signals/frequency-response/)
10. [低通、带通与滤波器](prep/signals/filters/)
11. [带宽、截止频率与占用频谱](prep/signals/bandwidth/)
12. [采样定理、混叠与理想重建](prep/signals/sampling-theorem/)
13. [确知信号、频谱与相关](topics/signals/spectra/)
14. [复基带与信号空间](topics/signals/iq/)
15. [线性模拟调制与相干解调](topics/analog/am/)
16. [抽样与模拟脉冲调制](topics/analog/sampling/)

### 量化噪声，做出第一次判决

能用方差和带宽读出噪声功率，用高斯尾面积计算一次 BPSK 判错。

1. [事件、概率与随机变量](prep/probability/random-variable/)
2. [概率质量、概率密度与分布函数](prep/probability/density/)
3. [期望、方差与均方值](prep/probability/moments/)
4. [高斯分布、标准化与 Q 函数](prep/probability/gaussian/)
5. [两个随机变量的协方差与相关系数](prep/probability/correlation/)
6. [互相关、自相关与时延](prep/probability/cross-correlation/)
7. [随机过程与广义平稳](prep/probability/stationarity/)
8. [功率谱密度 PSD](prep/probability/psd/)
9. [白噪声、高斯白噪声与 AWGN](prep/probability/white-noise/)
10. [通信中常用的随机变量](topics/signals/random-variables/)
11. [随机过程、平稳性与展开](topics/signals/random-process/)
12. [传输媒介、信道模型与链路预算](topics/signals/channels/)
13. [量化、PCM 与电话编码](topics/analog/quantization/)
14. [PAM、PSK、QAM 与多维星座](topics/modulation/psk/)
15. [MAP、ML、匹配滤波与充分统计量](topics/modulation/optimum/)
16. [相干接收、误码率与功率受限信号](topics/modulation/error-rate/)
17. [数字基带、Nyquist 准则与眼图](topics/transmission/baseband/)

### 理解压缩与可靠速率

能计算离散信源的熵，区分信源压缩、信道编码与容量上限。

1. [自信息、熵与信源编码](prep/information/entropy/)
2. [条件熵、互信息与信道容量](prep/information/mutual-information/)
3. [熵、信源编码与率失真](topics/information/information/)
4. [信道容量、可靠性函数与截止速率](topics/information/capacity/)

<!-- guide:end -->

## 学完主线后

- [均衡与同步](topics/transmission/equalization/) · 从眼图和符号间干扰继续
- [差错控制编码](topics/information/block/) · 用冗余发现和纠正错误
- [OFDM 与扩频](topics/multicarrier/ofdm/) · 用正交分量组织并行传输
- [多径衰落与多天线](topics/wireless/fading-models/) · 跟踪时变信道对波形的影响
- [多址与通信网](topics/networks/access/) · 了解多用户怎样共享链路
