# RailPrep · RRB NTPC Graduate

RailPrep is a Hindi-first study planner for CBT-1 and CBT-2. It keeps three things separate that are easy to mix up during exam prep — time spent studying, topics you’ve finished, and how well you’re scoring on mock tests.

**[Download RailPrep.html](https://github.com/jit8899/railprep-ntpc/raw/refs/heads/main/RailPrep.html)** · [हिंदी में शुरुआत](#हिंदी-में-शुरुआत) · [Build from source](#build-from-source)

Open the downloaded file in a browser. The dashboard runs offline, including the Hindi fonts and charts. The three screenshots below show the running app with fictional study records. A fresh copy starts empty.

![RailPrep dashboard showing 90 of 179 topics completed, subject progress and a daily timetable in Hindi](docs/previews/dashboard.jpg)

## हिंदी में शुरुआत

1. **CBT-1 या CBT-2 चुनें।** दोनों की चेकलिस्ट, टाइमटेबल और टेस्ट के रिकॉर्ड अलग हैं।
2. **सिलेबस** में कोई विषय चुनें। जैसे रीजनिंग में *सादृश्यता (Analogy)* खोलें और *संख्या युग्म* पूरा होने पर टिक करें। ग्राफ़ बदलेगा और अगले दिन का रिवीजन जुड़ जाएगा।
3. **टाइमटेबल** में पढ़ाई का समय बदलें। सेशन पूरा करने का टिक अलग है, ताकि आधे पढ़े अध्याय को बाद में जारी रख सकें।
4. **प्रैक्टिस** में कुल, सही और गलत प्रश्न भरें। छूटे हुए प्रश्न और कटौती के बाद का स्कोर अपने आप दिखेंगे।

## Syllabus and revision

The checklist breaks the syllabus into **44 chapters and 179 topics** across Mathematics, General Intelligence & Reasoning, and General Awareness. Search in Hindi or English, filter by subject, or choose **High Priority** to narrow the list. Tap a PYQ badge to inspect its source and sample size.

![Reasoning filtered to six priority chapters with Analogy expanded and the two CBT patterns alongside it](docs/previews/syllabus.jpg)

The first review is due the next day. After each review, the suggested gap increases to 3, 7, 15 and then 30 days. Tap a date to reschedule it. The study calendar follows Indian Standard Time.

## Practice scores

A 100-question mock with 82 correct, 9 incorrect and 9 unanswered earns **79 marks**. The dashboard deducts one-third of a mark for each incorrect answer. Accuracy only counts attempted questions.

![Eight sample CBT-1 mock-test results with net scores, overall accuracy and a seven-day topic completion graph](docs/previews/practice.jpg)

## Where the priorities come from

| Evidence | How RailPrep uses it |
| --- | --- |
| [RRB Graduate notification, CEN 06/2025, pages 18–19](https://rrbbhopal.gov.in/Final%20CEN%2006_2025_21-10-2025_Publish.pdf#page=18) | Exam sections, indicative question counts, timing and marking rules. The smaller checklist items are a study breakdown. |
| [PYQArena Graduate CBT-1 question counts](https://www.pyqarena.com/rrb-ntpc-graduate-pyq/) | Selected chapters with at least 90 questions in the CEN 05/2024 collection and 45 in CEN 06/2025. The collections cover different numbers of shifts. |
| QMaths CBT-2 topic indexes for [Maths](https://cdn.qmaths.in/pdfs/rrb-ntpc-graduate-2025/cbt2/topics/v1/RRB-NTPC-Graduate-2025-CBT2-EN-Mathematics-TopicWise.pdf#page=2), [Reasoning](https://cdn.qmaths.in/pdfs/rrb-ntpc-graduate-2025/cbt2/topics/v1/RRB-NTPC-Graduate-2025-CBT2-EN-General-Intelligence-and-Reasoning-TopicWise.pdf#page=2) and [General Awareness](https://cdn.qmaths.in/pdfs/rrb-ntpc-graduate-2025/cbt2/topics/v1/RRB-NTPC-Graduate-2025-CBT2-BN-General-Awareness-TopicWise.pdf#page=2) | The **1 पेपर** label identifies selected topics with at least three questions in one CEN 06/2025 paper. A single paper cannot establish a multi-year trend. |

RailPrep is an independent study project. The priority rules are study suggestions. Chapter counts can differ by publisher and do not predict the next exam.

## Keep your progress

The offline file saves records in browser storage. Keep using the same file and browser profile. Before moving the file, switching devices or clearing browser data, choose **प्रोफाइल और बैकअप → बैकअप डाउनलोड करें**. Import the JSON through **बैकअप से वापस लाएँ** on the other device. Restoring a backup replaces both stages. Keep your personal backup out of Git.

## Build from source

The interface uses React, TypeScript and Lucide icons. The build bundles the code, styles and fonts into one HTML file. Use Node.js 24 and npm.

```sh
git clone https://github.com/jit8899/railprep-ntpc.git
cd railprep-ntpc
npm ci
npm test
```

Open `RailPrep.html` in a browser. Run `npm run build` after edits. The tests check the TypeScript build, both study plans, revision dates, progress percentages, mock scoring and the optional Apps Script storage adapter using simulated services.

- [Course data and review rules](src/course.ts)
- [Dashboard components](src/Dashboard.tsx)
- [Optional private Apps Script deployment](adapters/apps-script/README.md)

To reproduce the screenshots with example data, run `node tools/sample.mjs`. Import `dist/sample.json` into a fresh browser profile. The dates are relative to the day the sample is generated.

If you spot a syllabus or PYQ discrepancy, [open an issue](https://github.com/jit8899/railprep-ntpc/issues) with the exam stage, chapter and source. Leave out personal study records.
