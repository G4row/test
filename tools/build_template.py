#!/usr/bin/env python3
"""Builds templates/WSK_master.xlsx from core/schema.js (+ demo data below).

Run from the repo folder:  python3 tools/build_template.py
Needs: openpyxl  (pip install openpyxl)
"""
import json
import re
import sys
from datetime import date, datetime, time
from pathlib import Path

from openpyxl import Workbook
from openpyxl.comments import Comment
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parent.parent
SRC = (ROOT / "core" / "schema.js").read_text(encoding="utf-8")
SCHEMA = json.loads(re.search(r"window\.WSK_SCHEMA\s*=\s*(\{.*\})\s*;\s*$", SRC, re.S).group(1))
OUT = ROOT / "templates" / "WSK_master.xlsx"

HEAD_FILL = PatternFill("solid", fgColor="0F4D22")
HEAD_FONT = Font(bold=True, color="E6FFEC")
FORMATS = {"date": "yyyy-mm-dd", "time": "hh:mm", "datetime": "yyyy-mm-dd hh:mm"}


def d(s):
    return datetime.strptime(s, "%Y-%m-%d").date()


def dt(s):
    return datetime.strptime(s, "%Y-%m-%d %H:%M")


def tm(s):
    h, m = s.split(":")
    return time(int(h), int(m))


# ---------------------------------------------------------------- demo data
RACKS = ["D%02d" % n for n in range(9, 22)] + ["D51", "D52", "D53", "D54", "D60"]
DEMO = {
    "Settings": [
        ["AppName", "WSK Toolbox", "Name shown in the app"],
        ["LocationDisplay", "{RACK}-{POSITION}-{HIGH}{LOCATION}", "How a location is written, e.g. D14-001-11 / D14-001-A1"],
        ["LocationBarcode", "{RACK}{POSITION}{HIGH}{LOCATION}", "What the barcode holds, e.g. D1400111 / D14001A1"],
        ["Currency", "EUR", "Currency for the budget"],
        ["ShiftTarget", "125", "Replenishments per shift (7 h of work)"],
        ["PhoneKeepWeeks", "4", "Weeks of history kept on the phone after a sync with the laptop"],
        ["WarnRowsPerSheet", "50000", "The data panel warns when a sheet passes this many rows"],
        ["LaptopAddress", None, "Laptop at home, e.g. http://192.168.1.50:8080 (laptop phase)"],
    ],
    "Users": [["USR-001", "Demo", "REACH", None, "YES", dt("2026-12-01 08:00")]],
    "LocationFormat": [
        ["RACK", 1, "D99", "D09-D21, D51-D54, D60", "Rack / sector"],
        ["POSITION", 2, "999", "000-040", "Position along the rack"],
        ["HIGH", 3, "9|A", "1-4 | A-D", "Digit = rack level (picking). Letter = floor for the pallet (bulk, reach truck)"],
        ["LOCATION", 4, "9", "1-9", "Place on that level or floor"],
    ],
    "Zones": [
        ["ZON-PICK", "Picking", "HIGH:9", "HIGH is a digit, e.g. D14-001-11"],
        ["ZON-BULK", "Bulk", "HIGH:A", "HIGH is a letter, e.g. D14-001-A1"],
    ],
    "Racks": [[r, str(i // 2 + 1), "L" if i % 2 == 0 else "R", 0, 40, "1-4", "1-9", "A-D", "1-2", "CLI-001", None]
              for i, r in enumerate(RACKS)],
    "Clients": [["CLI-001", "Demo foodservice", "Demo client"]],
    "MasterData": [
        ["P-1001", "Friet 10 mm 4x2,5 kg", "CLI-001", 4, 80, 2.5, "EU", "D14-001-11"],
        ["P-1002", "Mayonaise emmer 10 L", "CLI-001", 1, 60, 10, "EU", "D14-001-12"],
        ["P-1003", "Ketchup 3x3 L", "CLI-001", 3, 70, 3, "EU", "D14-002-11"],
        ["P-1004", "Frituurolie 10 L", "CLI-001", 1, 60, 9.2, "EU", "D14-002-12"],
        ["P-1005", "Tomatenblokjes 6x2,5 kg", "CLI-001", 6, 48, 2.5, "EU", "D15-001-11"],
        ["P-1006", "Koffiebonen 6x1 kg", "CLI-001", 6, 90, 1, "EU", "D15-001-12"],
        ["P-1007", "Servetten 33x33 2400 st", "CLI-001", 1, 40, 4.1, "EU", "D15-002-11"],
        ["P-1008", "Kipfilet 5x2 kg", "CLI-001", 5, 90, 2, "EU", "D15-002-12"],
    ],
    "Stock": [
        ["PAL-000101", "D14-001-A1", "P-1001", 320, None, d("2026-11-20"), None],
        ["PAL-000102", "D14-001-B1", "P-1001", 320, None, d("2026-11-27"), None],
        ["PAL-000103", "D14-001-C1", "P-1002", 60, None, d("2026-11-22"), None],
        ["PAL-000104", "D14-002-A1", "P-1003", 210, None, d("2026-11-18"), None],
        ["PAL-000105", "D14-002-B1", "P-1004", 60, "RESERVED", d("2026-11-25"), "50320"],
        ["PAL-000106", "D15-001-A1", "P-1005", 288, None, d("2026-11-21"), None],
        ["PAL-000107", "D15-001-B1", "P-1006", 540, None, d("2026-11-26"), None],
        ["PAL-000108", "D15-002-A1", "P-1007", 40, None, d("2026-11-19"), None],
        ["PAL-000109", "D15-002-B1", "P-1008", 450, "BLOCKED", d("2026-11-28"), None],
        ["PAL-P0001", "D14-001-11", "P-1001", 12, None, d("2026-12-03"), None],
        ["PAL-P0002", "D14-001-12", "P-1002", 3, None, d("2026-12-02"), None],
        ["PAL-P0003", "D14-002-11", "P-1003", 20, None, d("2026-12-01"), None],
        ["PAL-P0004", "D15-001-11", "P-1005", 8, None, d("2026-12-03"), None],
    ],
    "Inbound": [
        ["IN-0001", "4500136", "CLI-001", d("2026-12-07"), tm("07:30"), "D1", "P-1001", 640, None],
        ["IN-0002", "4500136", "CLI-001", d("2026-12-07"), tm("07:30"), "D1", "P-1006", 1080, None],
        ["IN-0003", "4500141", "CLI-001", d("2026-12-08"), tm("08:15"), "D2", "P-1008", 900, "Chilled"],
    ],
    "Orders": [
        ["50319-1", "50319", 1, "CLI-001", d("2026-12-07"), "Urgent", "P-1001", 8, "Own transport"],
        ["50319-2", "50319", 2, "CLI-001", d("2026-12-07"), "Urgent", "P-1002", 2, "Own transport"],
        ["50319-3", "50319", 3, "CLI-001", d("2026-12-07"), "Urgent", "P-1005", 6, "Own transport"],
        ["50320-1", "50320", 1, "CLI-001", d("2026-12-07"), "Normal", "P-1003", 3, "Own transport"],
        ["50320-2", "50320", 2, "CLI-001", d("2026-12-07"), "Normal", "P-1006", 12, "Own transport"],
        ["50320-3", "50320", 3, "CLI-001", d("2026-12-07"), "Normal", "P-1007", 1, "Own transport"],
    ],
    "Outbound": [
        ["LD-0001", "Own transport", "NL-01-WSK", d("2026-12-07"), tm("05:30"), "D4", "50319", "CLI-001", 2],
        ["LD-0002", "Own transport", "NL-01-WSK", d("2026-12-07"), tm("05:30"), "D4", "50320", "CLI-001", 1],
    ],
    "Tasks": [
        dict(TaskID="TSK-001", ShiftDay=d("2026-12-04"), Week="2026-W49", Day="Friday", Origin="SECTOR", RackID="D14", Type="REPL", Source="System", UserID="USR-001", Status="DONE", Start=dt("2026-12-04 16:12"), End=dt("2026-12-04 16:16")),
        dict(TaskID="TSK-002", ShiftDay=d("2026-12-04"), Week="2026-W49", Day="Friday", Origin="SECTOR", RackID="D14", Type="REPL", Source="Picker", UserID="USR-001", Status="PARTIAL", Start=dt("2026-12-04 16:20"), End=dt("2026-12-04 16:25")),
        dict(TaskID="TSK-003", ShiftDay=d("2026-12-04"), Week="2026-W49", Day="Friday", Origin="SECTOR", RackID="D15", Type="REPL", Source="System", UserID="USR-001", Status="DONE", Start=dt("2026-12-04 16:31"), End=dt("2026-12-04 16:34")),
        dict(TaskID="TSK-004", ShiftDay=d("2026-12-04"), Week="2026-W49", Day="Friday", Origin="COMMS", RackID="D15", LocationID="D15-002-12", Type="REPL", Source="Picker", PickerNo="Demo", RequestedBy="USR-001", UserID="USR-001", Status="NOTDONE", Qty=6, Posted=dt("2026-12-04 16:38"), Start=dt("2026-12-04 16:40"), End=dt("2026-12-04 16:41"), Resets=0, Note="Bulk pallet blocked"),
        dict(TaskID="TSK-005", ShiftDay=d("2026-12-04"), Week="2026-W49", Day="Friday", Origin="COMMS", RackID="D14", LocationID="D14-001-12", Type="REPL", Source="Picker", PickerNo="Demo", RequestedBy="USR-001", UserID="USR-001", Status="DONE", Posted=dt("2026-12-04 16:58"), Start=dt("2026-12-04 17:02"), End=dt("2026-12-04 17:06"), Resets=1),
        dict(TaskID="TSK-006", ShiftDay=d("2026-12-04"), Week="2026-W49", Day="Friday", Origin="COMMS", RackID="D15", LocationID="D15-001-12", Type="REPL", Source="Picker", PickerNo="Demo", RequestedBy="USR-001", UserID="USR-001", Status="FULL", Posted=dt("2026-12-04 17:08"), Start=dt("2026-12-04 17:10"), End=dt("2026-12-04 17:11"), Resets=0, Note="Location was already full"),
        dict(TaskID="TSK-007", Week="week1", Day="Friday", Origin="LOG", RackID="D14", LocationID="D14-003-11", Type="REPL", Source="Picker", PickerNo="Picker1", Status="DONE", Qty=12),
    ],
    "TaskLog": [
        ["LOG-001", "TSK-005", "POST", "USR-001", dt("2026-12-04 16:50"), None],
        ["LOG-002", "TSK-005", "ACCEPT", "USR-001", dt("2026-12-04 16:52"), None],
        ["LOG-003", "TSK-005", "RESET", "USR-001", dt("2026-12-04 16:55"), "Forklift needed elsewhere"],
        ["LOG-004", "TSK-005", "ACCEPT", "USR-001", dt("2026-12-04 17:02"), None],
        ["LOG-005", "TSK-005", "DONE", "USR-001", dt("2026-12-04 17:06"), None],
    ],
    "Notes": [["NOT-001", "D15-002-12", "TSK-004", "USR-001", "Bulk pallet blocked, reported to the team lead"]],
    "KPI": [
        ["KPI-001", "Replenishments per shift", "Tasks", "COUNT", "Status=DONE,PARTIAL,NOTDONE,FULL", 125, "SHIFT", "locations", None],
        ["KPI-002", "Minutes per task", "Tasks", "AVG_MIN", "Status=DONE,PARTIAL,NOTDONE,FULL", 3.36, "TASK", "min", "7 h x 60 / 125"],
        ["KPI-003", "Labour cost per replenishment", "Tasks", "COST", "Status=DONE,PARTIAL,NOTDONE,FULL", None, "TASK", "EUR", "Budget CC-LABOR / tasks done: links Training and Budget"],
    ],
    "Shifts": [["SHF-001", "Evening", tm("16:00"), 7, "15-30-15", tm("16:00"), "A break every two hours"]],
    "Places": [
        ["PLC-001", "WAREHOUSE", "Demo warehouse North", "Utrecht", None, None, None, "Demo"],
        ["PLC-002", "WAREHOUSE", "Demo warehouse South", "Eindhoven", None, None, None, "Demo"],
        ["PLC-003", "STATION", "Utrecht Centraal", "Utrecht", None, None, None, "Demo"],
    ],
    "Routes": [["RTE-001", "PLC-001", "PLC-002", "CAR", 60, "Demo"]],
    "CostCenters": [
        ["CC-RENT", "Warehouse rent", "FIXED", 18000, "Demo amount"],
        ["CC-LEASE", "Reach truck lease", "FIXED", 2400, "Demo amount"],
        ["CC-ENERGY", "Energy (charging, light, cooling)", "VARIABLE", 3500, "Demo amount"],
        ["CC-LABOR", "Wages", "LABOR", 42000, "Demo amount, paid weekly"],
        ["CC-PACK", "Packaging and pallets", "VARIABLE", 1800, "Demo amount"],
        ["CC-MAINT", "Maintenance", "VARIABLE", 900, "Demo amount"],
    ],
    "Budget": [
        ["BUD-001", d("2026-12-01"), "CC-RENT", None, "Rent December", 18000, "YES", None],
        ["BUD-002", d("2026-12-01"), "CC-LEASE", None, "Lease 2 reach trucks", 2400, "YES", None],
        ["BUD-003", d("2026-12-02"), "CC-MAINT", None, "Battery check reach truck 2", 320, "YES", None],
        ["BUD-004", d("2026-12-03"), "CC-ENERGY", None, "Energy advance December", 3500, "NO", "Carries over if unpaid"],
        ["BUD-005", d("2026-12-04"), "CC-PACK", None, "Stretch film + 40 EU pallets", 760, "YES", None],
        ["BUD-006", d("2026-12-05"), "CC-LABOR", None, "Wages week 49", 10500, "YES", None],
        ["BUD-007", d("2026-12-05"), "CC-MAINT", "PRJ-001", "Deposit extra batteries", 1500, "NO", None],
    ],
    "Projects": [
        ["PRJ-001", "Extra reach truck batteries", 6000, "ACTIVE", "Demo"],
        ["PRJ-002", "Rack extension D61", 25000, "PLANNED", "Demo"],
    ],
}


def locations():
    rows = []
    for rack in ("D14", "D15"):
        for pos in range(1, 6):
            p = "%03d" % pos
            for high, loc in [("1", "1"), ("1", "2"), ("A", "1"), ("B", "1"), ("C", "1"), ("D", "1")]:
                code = "%s-%s-%s%s" % (rack, p, high, loc)
                zone = "ZON-PICK" if high.isdigit() else "ZON-BULK"
                rows.append([code, code.replace("-", ""), rack, p, high, loc, zone, None, None])
    return rows


DEMO["Locations"] = locations()


def coffeeshops():
    src = (ROOT / "tools" / "data" / "coffeeshops.js").read_text(encoding="utf-8")
    shops = json.loads(src[src.index("["):src.rindex("]") + 1])
    smoke = {True: "YES", False: "NO"}
    return [["CS-" + s["id"][1:], "COFFEESHOP", s["name"], s["city"], s.get("address") or None, None, smoke.get(s.get("smoke")), s.get("src") or None]
            for s in shops]


DEMO["Places"] = DEMO["Places"] + coffeeshops()

LAYOUT = [
    ["#"] * 12,
    ["#", "D09", ".", "D10", "D11", ".", "D12", "D13", ".", "D14", "D15", "#"],
    ["#", "D09", ".", "D10", "D11", ".", "D12", "D13", ".", "D14", "D15", "#"],
    ["#", "D09", ".", "D10", "D11", ".", "D12", "D13", ".", "D14", "D15", "#"],
    ["#"] + ["."] * 10 + ["#"],
    ["#", "D16", ".", "D17", "D18", ".", "D19", "D20", ".", "D21", None, "#"],
    ["#", "D16", ".", "D17", "D18", ".", "D19", "D20", ".", "D21", None, "#"],
    ["#"] + ["."] * 10 + ["#"],
    ["#", "D51", "D52", ".", "D53", "D54", ".", "D60", None, None, None, "#"],
    ["#"] + ["."] * 10 + ["#"],
    ["#", "DOCK", "DOCK", "DOCK", ".", None, None, None, "OFFICE", "OFFICE", None, "#"],
    ["#"] * 12,
]


# ---------------------------------------------------------------- writing
def head(ws, names, notes=None):
    ws.append(names)
    for i, n in enumerate(names, 1):
        c = ws.cell(row=1, column=i)
        c.fill, c.font = HEAD_FILL, HEAD_FONT
        if notes and notes.get(n):
            c.comment = Comment(notes[n], "WSK")
    ws.freeze_panes = "A2"


def widths(ws, ncols, minw=8, maxw=42):
    for i in range(1, ncols + 1):
        w = minw
        for row in ws.iter_rows(min_col=i, max_col=i, max_row=min(ws.max_row, 300)):
            v = row[0].value
            if v is not None:
                w = max(w, len(str(v)) + 2)
        ws.column_dimensions[get_column_letter(i)].width = min(w, maxw)


def main(out=OUT, demo=DEMO, layout=LAYOUT):
    wb = Workbook()
    ws = wb.active
    ws.title = "Instructions"
    for i, line in enumerate(SCHEMA["instructions"]):
        ws.append([line])
        if i == 0:
            ws.cell(row=1, column=1).font = Font(bold=True, size=14)
    ws.append([])
    ws.append(["Sheet", "Content", "Modules"])
    for c in ws[ws.max_row]:
        c.fill, c.font = HEAD_FILL, HEAD_FONT
    for t in SCHEMA["tables"]:
        ws.append([t["name"], t["desc"], ", ".join(t["modules"])])
    ws.column_dimensions["A"].width = 18
    ws.column_dimensions["B"].width = 100
    ws.column_dimensions["C"].width = 20

    sc = wb.create_sheet("_Schema")
    head(sc, ["Table", "Column", "Type", "Required", "References", "Description", "Modules"])
    for t in SCHEMA["tables"]:
        mods = ", ".join(t["modules"])
        if t.get("grid"):
            sc.append([t["name"], "(grid)", "grid", None, None, t["desc"], mods])
            continue
        for c in t["cols"]:
            sc.append([t["name"], c[0], c[1], "YES" if c[2] else None, c[3] or None, c[4], mods])
        if t.get("audit"):
            sc.append([t["name"], "CreatedBy", "text", None, "Users.UserID", "Who made the row (filled in by the app)", mods])
            sc.append([t["name"], "CreatedAt", "datetime", None, None, "When the row was made (filled in by the app)", mods])
    sc.auto_filter.ref = sc.dimensions
    widths(sc, 7, maxw=70)

    for t in SCHEMA["tables"]:
        ws = wb.create_sheet(t["name"])
        if t.get("grid"):
            for row in layout:
                ws.append(row)
            for i in range(1, 13):
                ws.column_dimensions[get_column_letter(i)].width = 8
            for row in ws.iter_rows():
                for c in row:
                    c.alignment = Alignment(horizontal="center")
            continue
        cols = [c[0] for c in t["cols"]]
        types = [c[1] for c in t["cols"]]
        notes = {c[0]: c[4] + (("  →  " + c[3]) if c[3] else "") for c in t["cols"]}
        if t.get("audit"):
            cols += ["CreatedBy", "CreatedAt"]
            types += ["text", "datetime"]
            notes["CreatedBy"] = "Who made the row (Users.UserID)"
            notes["CreatedAt"] = "When the row was made"
        head(ws, cols, notes)
        for r in demo.get(t["name"], []):
            if isinstance(r, dict):
                given = r.get("CreatedBy") is not None or r.get("CreatedAt") is not None
                r = [r.get(c) for c in cols if given or c not in ("CreatedBy", "CreatedAt") or not t.get("audit")]
            else:
                r = list(r)
            if t.get("audit") and len(r) == len(cols) - 2:
                start = next((v for v in r if isinstance(v, datetime)), None)
                when = start or next((datetime.combine(v, time(9, 0)) for v in r if isinstance(v, date)), datetime(2026, 12, 1, 9, 0))
                r += ["USR-001", when]
            assert len(r) == len(cols), (t["name"], r)
            ws.append(r)
        for i, ty in enumerate(types, 1):
            if ty in FORMATS:
                for row in ws.iter_rows(min_row=2, min_col=i, max_col=i):
                    row[0].number_format = FORMATS[ty]
        ws.auto_filter.ref = "A1:%s%d" % (get_column_letter(len(cols)), max(ws.max_row, 1))
        widths(ws, len(cols))

    out.parent.mkdir(parents=True, exist_ok=True)
    wb.save(out)
    print("saved", out, "sheets:", len(wb.sheetnames))


if __name__ == "__main__":
    sys.exit(main())
