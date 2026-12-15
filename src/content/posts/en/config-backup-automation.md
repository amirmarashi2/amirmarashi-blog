---
title: "Manual config backups fail. Start with one small script."
description: "For two years I backed up 40 devices by hand every Friday, until a switch died and the newest config was from July. Here is how I started from zero."
pubDate: 2026-12-13
lang: en
tags: ["Network Automation", "Config Backup", "Python"]
---

I had a backup problem for two years and didn't know it.

Every Friday I'd open SecureCRT, log into 40-something devices one by one, run `show running-config`, paste the output into Notepad++, and save it to a shared drive with a name like `r1_backup_final_v2.txt`. It took about two hours, and I told myself it was fine because I was "being thorough".

## The Tuesday a switch died

A switch in one of the wiring closets died on a Tuesday morning. I went looking for its config. The newest copy I could find was from July. It was a 2960 sitting behind 40 desks, and of course there was no spare.

We rebuilt it from memory and an old Visio diagram. It took most of the day. Nobody yelled at me, which somehow felt worse than if they had.

## Why manual backups fail

The problem wasn't laziness. Manual backups depend on a human remembering:

- When you're tired or in a hurry, one device gets skipped and you never find out.
- Names like `final`, `final_v2`, `final_ok` tell you nothing about the date.
- File timestamps change when you copy files, so they can't be trusted.
- Nobody checks whether the backup actually ran. You only find out when you need it.

## The smallest thing that works

The fix wasn't a platform or a budget. A Python script that connects over SSH, pulls the config, and saves it with the date in the filename:

```python
from datetime import date
from pathlib import Path
from netmiko import ConnectHandler

devices = [
    {"device_type": "cisco_ios", "host": "192.0.2.1", "username": "netops", "password": "***"},
    {"device_type": "cisco_ios", "host": "192.0.2.2", "username": "netops", "password": "***"},
]

Path("backups").mkdir(exist_ok=True)

for dev in devices:
    with ConnectHandler(**dev) as conn:
        config = conn.send_command("show running-config", read_timeout=60)
    out = Path("backups") / f"{dev['host']}_{date.today().isoformat()}.cfg"
    out.write_text(config, encoding="utf-8")
    print("saved", out)
```

Install with `pip install netmiko`, and those few lines solve a two-year problem.

## Scheduling is the whole point

A script you have to remember to run is the same manual backup with a nicer look. It has to run by itself.

On Linux with cron:

```bash
0 2 * * * cd /opt/netops && python backup.py >> backup.log 2>&1
```

On Windows with Task Scheduler, every night at 2 AM.

After that I never thought about backups again. I only noticed the files when I saw today's date on them.

## What comes next

Once backups run on their own, two small things multiply their value:

1. **Diff against yesterday:** if a line changed that you didn't change, you want to know.
2. **Config audit:** the same backups can be read and scored for security risks. I put that script on GitHub: [network-audit-kit](https://github.com/amirmarashi2/network-audit-kit).

If you're still copying configs by hand, start with backups. Just backups. One script, one folder, every night. Everything else in automation can wait.
