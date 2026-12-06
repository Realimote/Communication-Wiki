---
title: "多址、容量区域与随机接入"
description: "多址回答多个用户怎么共享链路。先区分预分配资源、按需调度和竞争接入。"
lesson: "access"
---

# 多址、容量区域与随机接入

多址回答多个用户怎么共享链路。先区分预分配资源、按需调度和竞争接入。

## FDMA、TDMA、CDMA 与空间接入

分别在频带、时隙、码或空间方向上区分用户。理想正交可简化检测，实际仍要处理保护带、同步误差、码相关和功率差。

## 高斯 MAC 容量区域

任意用户子集的速率和不得超过在给定其他用户信号时该子集可传的信息；两用户图由各自容量上界以及总容量上界围成。按不同顺序 SIC 可达到不同边角点。

## 频率复用

蜂窝用一定距离隔离同频小区，降低复用因子能增加容量也会加重同频干扰。六边形模型常用 $\frac{D}{R}=\sqrt{3N}$ 描述簇大小 N 下的理想复用距离。

## 纯 ALOHA 与时隙 ALOHA

以每帧时长的尝试负载 G 为例，理想独立泊松与无捕获模型下吞吐分别为 G e^(−2G) 和 G e^(−G)。时隙把碰撞脆弱窗口由 2 帧缩为 1 帧。

## 载波监听

CSMA 在发送前监听降低无谓碰撞，传播时延仍会使多个节点同时以为空闲。坚持策略、退避、隐藏终端与碰撞检测/避免影响吞吐和时延。

## 双用户 MAC 算例

两个用户的接收线性 SNR 分别为 3 和 1，复标量 AWGN 下两者的单用户速率上界为 2 和 1，总和上界是 $\log_2 5$。因此不能同时达到两个单用户上界。

## 自测

理想时隙 ALOHA 在 $G=1$ 的归一化吞吐是多少？

<details class="exercise">
<summary>查看解答</summary>

$G\exp(-G)=\frac{1}{e}\approx 0.368$，约每时隙 0.368 个成功帧。

</details>

## 教材对读

- [《通信原理》第 6 版 §14.3.6 ALOHA 网](../../../references/fan-6/#section-14-3-6) · PDF 第 466 页
- [《通信原理》第 6 版 §14.5.2 蜂窝网的小区划分和频率规划](../../../references/fan-6/#section-14-5-2) · PDF 第 476 页
- [Digital Communications, 5th ed. §16.1 Introduction to Multiple Access Techniques](../../../references/proakis/#section-16-1) · PDF 第 1047 页
- [Digital Communications, 5th ed. §16.2 Capacity of Multiple Access Methods](../../../references/proakis/#section-16-2) · PDF 第 1050 页
- [Digital Communications, 5th ed. §16.5 Random Access Methods](../../../references/proakis/#section-16-5) · PDF 第 1087 页
