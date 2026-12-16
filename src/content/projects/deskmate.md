---
title: 'DeskMate: A Voice-Controlled Desk Companion'
category: personal
featured: true
description: I built a voice-controlled dashboard on the ESP32-S3-EYE. Its TinyML models run entirely on the microcontroller, so I can switch screens and adjust the brightness offline.
platform: ESP32-S3-EYE
stack: C, ESP-IDF, FreeRTOS, ESP-SR, LVGL
image: &cover
    url: /deskmate-0.webp
    alt: 'DeskMate displaying PC activity beside a keyboard and monitor'
worksImage1: *cover
worksImage2:
    url: /deskmate-1.webp
    alt: 'A voice command recognized locally by DeskMate'
---

- Wrote the firmware in C with ESP-IDF and FreeRTOS, integrating the board’s LCD, buttons, motion sensor, and I²S microphone.
- Built an on-device speech recognition pipeline with ESP-SR. WakeNet listened for “Hi ESP” in the 16 kHz audio stream, then a quantized MultiNet7 model recognized one of ten commands.
- Connected a Rust daemon over MQTT with TLS to display Linux system metrics and Claude Code alerts.
- Routed button presses, voice commands, and network updates through a FreeRTOS queue so a single task managed the LVGL dashboard.
