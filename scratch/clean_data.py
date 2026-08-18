import json
import re
import sys
import os

sys.path.append(os.path.dirname(__file__))
from update_data import bca_2025
from build_bca2021 import bca_2021

# Read mca-2025 and mca-2021 from original text
with open("c:/Users/harsh/Desktop/AgcSyllabus/syllabusData.js", "r", encoding="utf-8") as f:
    text = f.read()

mca_2025_match = re.search(r'\{\s*id:\s*"mca-2025".*?\n    \},', text, re.DOTALL)
mca_2021_match = re.search(r'\{\s*id:\s*"mca-2021".*?\n    \}', text, re.DOTALL)

mca_2025_str = mca_2025_match.group(0) if mca_2025_match else ""
mca_2021_str = mca_2021_match.group(0) if mca_2021_match else ""

bca_2025_str = json.dumps(bca_2025, indent=6)
bca_2021_str = json.dumps(bca_2021, indent=6)

new_content = f"""/**
 * AGC Syllabus Hub Data Source
 * Amritsar Group of Colleges (AGC) & IKGPTU
 * Master of Computer Applications (MCA Batch 2025 & 2021) & Bachelor of Computer Applications (BCA Batch 2025 & 2021)
 */

const SYLLABUS_DATA = {{
  university: "I. K. Gujral Punjab Technical University Jalandhar",
  college: "Amritsar Group of Colleges (AGC Syllabus Hub)",
  courses: [
{bca_2025_str},
{bca_2021_str},
{mca_2025_str}
{mca_2021_str}
  ]
}};
"""

with open("c:/Users/harsh/Desktop/AgcSyllabus/syllabusData.js", "w", encoding="utf-8") as f:
    f.write(new_content)

print("Updated syllabusData.js with all 4 courses cleanly!")
