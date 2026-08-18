with open('c:/Users/harsh/Desktop/AgcSyllabus/syllabusData.js', 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if 'id' in l and ('bca' in l or 'mca' in l):
            print(idx+1, l.strip())
