---
layout: default
title: "Session Swap — Cookie Tampering / Broken Access Control"
date: 2026-12-29
description: "A WebVerse Pro lab on broken access control: the portal trusts an unsigned role cookie, so changing it from front_desk to admin opens the Admin Console."
manual_url: "/Session_Swap_Manual.html"
topics: "Broken access control · cookie tampering · OWASP A01:2021"
---

This post flags the full standalone manual for the Session Swap lab: tampering the unsigned `role` cookie, the quick curl version, why it works, and the server-side fix.

[Read the Session Swap manual](/Session_Swap_Manual.html)
