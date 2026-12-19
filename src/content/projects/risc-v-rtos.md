---
title: Preemptive Real-Time Operating System Kernel for RISC-V (ESP32-C6)
category: personal
featured: true
description: I built a fixed-priority RTOS kernel from scratch and used execution traces to verify scheduling and timing on the ESP32-C6.
platform: ESP32-C6
stack: C++, RISC-V assembly
image: &cover
    url: ../../assets/risc-v-rtos-0.webp
    alt: 'Timer ticks illustrated as a square wave alongside an ESP32-C6 board'
worksImage1: *cover
worksImage2:
    url: ../../assets/rtos-trace-detail.svg
    alt: 'First 25 ms of the recorded schedule. SEM briefly preempts P2 near 3.5 ms.'
---

- Designed and built a fixed-priority preemptive RTOS kernel from scratch in C++ and RISC-V assembly. It includes task control blocks (TCBs), static stacks with overflow guards, full-context switching in the trap handler, and timer-driven preemption with microsecond-level latency.
- Implemented absolute-time periodic scheduling with a skip-and-report overrun policy, wrap-around-safe tick arithmetic, and a binary semaphore with exactly-once wake-up, priority-ordered handoff, and atomic check-and-block.
- Built a low-overhead, loss-aware trace subsystem with serial-to-CSV export and schedule visualization to verify scheduling decisions and periodic timing.
- Validated the kernel on hardware with seven repeatable test scenarios and documented design choices in architecture decision records (ADRs).
