---
title: "Netmiko or Ansible? Where to start"
description: "That question is the wrong way around. These two tools don't solve the same problem: Netmiko is a library and Ansible is a framework, and the right learning order is different."
pubDate: 2026-12-15
lang: en
tags: ["Network Automation", "Ansible", "Python"]
---

"Should I learn Netmiko first or Ansible?"

I hear this a lot, and the short answer is: it's the wrong question. The two tools don't solve the same problem.

## Netmiko: a library

Netmiko is a Python library that makes SSH connections to network devices simple. You write the loop, the conditions and the logic yourself. Good for:

- one-off scripts: backup, audit, compliance checks
- parsing command output and making decisions from it
- environments where you don't have a control node

## Ansible: a framework

Ansible is a framework, not just a tool. Good for:

- the same task repeated across dozens of devices
- idempotency: the config matches what you want, instead of you pushing commands each time
- team workflows with inventory and roles

A minimal playbook for config backup:

```yaml
- name: Backup running-config
  hosts: cisco
  gather_facts: false
  tasks:
    - name: save running-config
      cisco.ios.ios_config:
        backup: true
        backup_options:
          dir_path: "./backups/{{ inventory_hostname }}"
```

## Quick comparison

| | Netmiko | Ansible |
|---|---|---|
| Type | Python library | Configuration framework |
| Entry | `pip install netmiko` | `pip install ansible` + inventory |
| Logic control | Full, it's your code | Limited to modules and plays |
| Learning curve | An afternoon if you know Python | Days to weeks |
| Best for | Specific scripts and parsing | Scale and consistency |

## My advice

Start with Netmiko to understand the devices and get quick wins: backups, data collection, audits. Once your script becomes something the team depends on, move to Ansible.

Automation isn't a tool choice. It's a sequence: **collect → understand → enforce**.

If you want to start with backups, the ready-made script is on GitHub: [network-audit-kit](https://github.com/amirmarashi2/network-audit-kit)
