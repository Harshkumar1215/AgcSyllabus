import json
import re

# Read bca_2024 from build_bca2024
with open("c:/Users/harsh/Desktop/AgcSyllabus/scratch/build_bca2024.py", "r", encoding="utf-8") as f:
    code = f.read()

# Execute build_bca2024 in isolated dict
d2024 = {}
exec(code, d2024)
bca_2024 = d2024["bca_2024"]

# Read bca_2021 from build_bca2021
with open("c:/Users/harsh/Desktop/AgcSyllabus/scratch/build_bca2021.py", "r", encoding="utf-8") as f:
    code2 = f.read()

d2021 = {}
exec(code2, d2021)
bca_2021 = d2021["bca_2021"]

# Read mca_2025 and mca_2021 from orig_mca.js
with open("c:/Users/harsh/Desktop/AgcSyllabus/scratch/orig_mca.js", "r", encoding="utf-8") as f:
    orig_text = f.read()

mca_2025_match = re.search(r'\{\s*id:\s*"mca-2025".*?\n    \},', orig_text, re.DOTALL)
mca_2021_match = re.search(r'\{\s*id:\s*"mca-2021".*?\n    \}', orig_text, re.DOTALL)

mca_2025_str = mca_2025_match.group(0) if mca_2025_match else ""
mca_2021_str = mca_2021_match.group(0) if mca_2021_match else ""

bca_2024_str = json.dumps(bca_2024, indent=6)
bca_2021_str = json.dumps(bca_2021, indent=6)

new_content = f"""/**
 * AGC Syllabus Hub Data Source
 * Amritsar Group of Colleges (AGC) & IKGPTU
 * Bachelor of Computer Applications (BCA Batch 2024 & 2021) & Master of Computer Applications (MCA Batch 2025 & 2021)
 */

const SYLLABUS_DATA = {{
  university: "I. K. Gujral Punjab Technical University Jalandhar",
  college: "Amritsar Group of Colleges (AGC Syllabus Hub)",
  courses: [
{bca_2024_str},
{bca_2021_str},
{mca_2025_str}
{mca_2021_str}
  ]
}};
"""

with open("c:/Users/harsh/Desktop/AgcSyllabus/syllabusData.js", "w", encoding="utf-8") as f:
    f.write(new_content)

print("Formated all 4 course objects into syllabusData.js cleanly!")
