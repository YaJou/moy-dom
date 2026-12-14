# -*- coding: utf-8 -*-
import re
from pathlib import Path

t = Path("src/data/houses.ts").read_text(encoding="utf-8")
fp = Path("src/lib/floor-plan.ts").read_text(encoding="utf-8")
has_plan = set(map(int, re.findall(r"^\s*(\d+):", fp, re.M)))

for m in re.finditer(r"id: (\d+),", t):
    hid = int(m.group(1))
    start = m.start()
    end = t.find("\n  },\n", start)
    block = t[start:end]
    fl = re.search(r'featureLine:\s*"([^"]*)"', block)
    repair = re.search(r'repair:\s*"([^"]*)"', block)
    gas = re.search(r'gas:\s*"([^"]*)"', block)
    print(f"#{hid}")
    print("  featureLine:", fl.group(1) if fl else None)
    print("  repair:", repair.group(1) if repair else None)
    print("  gas:", gas.group(1) if gas else None)
    print("  mapApprox:", "mapApproximate: true" in block)
    print("  floorPlan:", hid in has_plan)
    print("  cardShowsPlanSoon:", hid not in has_plan)
