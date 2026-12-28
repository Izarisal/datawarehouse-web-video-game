"""Verify the packaged workbook and generate the offline data bundle."""
import csv
import io
import json
import zipfile
import xml.etree.ElementTree as ET
from collections import Counter
from decimal import Decimal
from pathlib import Path

root = Path(__file__).resolve().parents[1]
years = list(range(1995, 2016))
headers = "Platform Tahun Genre Penerbit Total_Penjualan Jumlah_Game".split()


def read_rows(stream, delimiter):
    rows = csv.reader(stream, delimiter=delimiter)
    assert next(rows) == headers
    for platform, date, genre, publisher, sales, count in rows:
        units = Decimal(sales.replace(",", ".")) * 100
        assert int(units) == units and count == "1" and platform and genre and publisher
        yield [int(date[-4:]), genre, platform, publisher, int(units)]


with zipfile.ZipFile(root / "Kelompok4 tabdesk.twbx") as archive:
    workbook = ET.fromstring(archive.read("Kelompok4 tabdesk.twb"))
    source = next(f for f in archive.namelist() if f.endswith(".csv"))
    rows = list(read_rows(io.StringIO(archive.read(source).decode("utf-8-sig")), ";"))
with (root / "Kelompok_4_Clean_Output_ETL_UAS_DW.csv").open(encoding="utf-8-sig", newline="") as external:
    assert rows == list(read_rows(external, ","))
data = [r for r in rows if r[0] in years]
assert len(rows) == 16598 and len(data) == 15493 and sum(r[4] for r in data) == 808958
dashboard = workbook.find(".//dashboard")
labels = {n.text for n in dashboard.findall(".//run")}
assert {"8.089,58", "15.493", "Puncak 2008 - 678,90", "Puncak 2009 - 1.431",
        "Action", "PS2", "1.631,44 Total Penjualan", "1.233,46 Total Penjualan"} <= labels
sheets = {s.get("name"): s for s in workbook.findall(".//worksheet")}
assert len(sheets) == 8 and set(sheets) <= {z.get("name") for z in dashboard.findall(".//zone")}
report = {}
for i, dim in enumerate(["Tahun", "Genre", "Platform", "Publisher"]):
    for metric, field, color in [("Total Penjualan", "Total_Penjualan", "#FF515D"),
                                 ("Jumlah Game", "Jumlah_Game", "#FFB435")]:
        sheet = sheets[f"{metric} Berdasarkan {dim}"]
        assert sorted(int(m.get("member")) for m in sheet.findall(".//filter//groupfilter[@member]")) == years
        assert sheet.find(f".//format[@attr='mark-color'][@value='{color}']") is not None
        assert field in sheet.findtext(".//rows" if i == 0 else ".//cols")
        if i == 0:
            assert sheet.find(".//mark").get("class") == "Area"
        if i >= 2:
            assert sheet.find(f".//groupfilter[@count='10']/groupfilter[@expression='SUM([{field}])']") is not None
        sums = Counter()
        for row in data:
            sums[row[i]] += row[4] if metric == "Total Penjualan" else 1
        pairs = sorted(sums.items()) if i == 0 else sums.most_common(10 if i >= 2 else 12)
        report[sheet.get("name")] = {k: (v / 100 if metric == "Total Penjualan" else v) for k, v in pairs}
        if i == 0:
            assert sums.most_common(1)[0] == ((2008, 67890) if field == "Total_Penjualan" else (2009, 1431))

expected = [
    {2008: 678.90, 2009: 667.30}, {2009: 1431, 2013: 546, 2015: 614},
    {"Action": 1631.44, "Sports": 1243.32}, {"Action": 3048, "Sports": 2198},
    {"PS2": 1233.46, "X360": 968.78, "PS3": 946.76}, {"DS": 2131, "PS2": 2127},
    {"Nintendo": 1411.44, "Electronic Arts": 1080.43}, {"Electronic Arts": 1316, "Activision": 925, "Ubisoft": 904}
]
for result, reference in zip(report.values(), expected, strict=True):
    assert reference.items() <= result.items()
(root / "audit/angka.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
(root / "site/data.js").write_text("const records = " + json.dumps(data, separators=(",", ":")) + ";\n", encoding="utf-8")
print("OK | 16,598 rows match | 8 worksheets | 15,493 records | 8,089.58 million units")