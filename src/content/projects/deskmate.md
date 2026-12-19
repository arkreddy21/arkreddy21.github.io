---
title: 'DeskMate: A Voice-Controlled Desk Companion'
category: personal
featured: true
description: I built a voice-controlled dashboard on the ESP32-S3-EYE. Its TinyML models run entirely on the microcontroller, so I can switch screens and adjust the brightness offline.
platform: ESP32-S3-EYE
stack: C, ESP-IDF, FreeRTOS, ESP-SR, LVGL
image: &cover
    url: ../../assets/deskmate-0.webp
    alt: 'PC system metrics sent to the ESP32-S3-EYE dashboard over MQTT'
worksImage1: *cover
worksImage2:
    url: ../../assets/deskmate-1.webp
    alt: 'MultiNet7 processes 16 kHz microphone audio to control display brightness'
---

- Built an ESP32-S3 desk companion that shows live PC stats and Claude Code agent status on an LCD, and works as a Bluetooth LE remote for media and slides. Firmware is event-driven FreeRTOS with host-tested logic.
- Deployed an offline TinyML voice interface (wake word plus command recognition) with push-to-talk and a hardware-level mute, reaching 98% command accuracy.
- Designed a secure MQTT pipeline (TLS with a private CA, per-client ACLs) fed by a Rust PC daemon, with 495 ms median end-to-end latency.
- Debugged memory and resource contention across Wi-Fi, TLS and neural-network inference, and documented design decisions as ADRs.