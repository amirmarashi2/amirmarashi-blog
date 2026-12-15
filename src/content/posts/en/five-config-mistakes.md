---
title: "Five things I find in every network I audit"
description: "Last week I ran my audit script on a network and it found the same five things I always find: telnet on VTY lines, default SNMP communities, no syslog. None of them need a budget."
pubDate: 2026-12-14
lang: en
tags: ["Network Security", "Cisco", "Audit"]
---

Last week I ran my audit script on a network. It found the same five things I always find.

## 1. Telnet is still open on the VTY lines

```
line vty 0 4
 transport input telnet
```

The comment above that line says "temp for testing". The last change to that part of the config was in 2021.

The fix:

```
line vty 0 4
 transport input ssh
ip ssh version 2
```

## 2. SNMP community strings are still public and private

```
snmp-server community public RO
snmp-server community private RW
```

The problem isn't just the default name. The one with write access (RW) means anyone who can reach UDP/161 can read and change the config.

The fix: SNMPv3 with `authPriv`. If the gear is too old for that, at least rotate the community and restrict it with an ACL to management IPs.

## 3. exec-timeout 0 0 on console and VTY

```
line vty 0 4
 exec-timeout 0 0
```

Anyone who walks up to an open session stays in it forever. In a wiring closet, "whoever is at the console" is usually the technician who left their laptop there for lunch.

The fix: `exec-timeout 10 0`.

## 4. Plaintext passwords, or type 7

```
username admin password 7 0822455D0A16
```

Type 7 isn't encryption. It's a simple substitution you can reverse in seconds with a ten-line script. Configs that still have `password cisco` don't need a discussion at all.

The fix:

```
enable secret 9 <hash>
username admin secret 9 <hash>
```

## 5. No logging host

When something breaks at 2 AM, the only record is whatever is left in the buffer, and only if nobody cleared it.

The fix:

```
logging host 10.10.10.50
logging trap informational
logging buffered 16384
```

## None of this needs a budget

All of it can be fixed in one afternoon with a checklist. The problem is that people don't run checklists by hand.

So I turned the checklist into a small script: it reads your configs, scores each device, shows the exact line that's wrong, and writes down the fix for each finding. A sample network with these same five issues scored 12 out of 100.

The script and a sample report are on GitHub: [network-audit-kit](https://github.com/amirmarashi2/network-audit-kit)

If you want to run it yourself, there are two sample configs in the repo so you can try it without touching real devices.
