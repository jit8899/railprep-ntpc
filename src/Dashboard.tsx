import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  RefreshCcw,
  ChartNoAxesCombined,
  Bell,
  ChevronDown,
  ChevronUp,
  Info,
  Calculator,
  Brain,
  Globe2,
  CalendarCheck2,
  Pencil,
  Plus,
  Trash2,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  Search,
  CloudCheck,
  HardDrive,
  Download,
  Upload,
  CheckCircle2,
  RotateCcw,
  ChartPie,
  Target,
  TrendingUp,
  BookMarked,
  Link2,
  GraduationCap,
  Activity,
  ClipboardList,
  History,
  CalendarClock,
  NotebookPen,
} from "lucide-react";
import Landscape from "./Landscape";
import {
  subjects,
  english,
  colors,
  hues,
  official,
  trend,
  paper,
  chapters,
  priority,
  topics,
  today,
  shift,
  format,
  defaults,
  net,
  pct,
  intervals,
  review,
  type Chapter,
  type Session,
  type Stage,
  type Score,
  type Data,
} from "./course";
import { useStudy, local } from "./store";
const makeId = () =>
  globalThis.crypto?.randomUUID?.() ||
  Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
const pages = ["डैशबोर्ड", "सिलेबस", "टाइमटेबल", "रिवीजन", "प्रैक्टिस"];
const icons = [LayoutDashboard, BookOpen, CalendarDays, RefreshCcw, ChartNoAxesCombined];
const subicons = [Calculator, Brain, Globe2, BookMarked];
const sessionNames = [...subjects, "रिवीजन"];
const scoreNames = [...subjects, "Full Mock", "मिश्रित अभ्यास"];
const emptySession: Session = {
  id: "",
  start: "10:00",
  end: "11:00",
  title: "",
  sub: 0,
  done: false,
};
const emptyScore: Score = { id: "", title: "", sub: 3, total: 100, correct: 0, wrong: 0, day: "" };
function SubjectIcon({ s }: { s: number }) {
  const Icon = subicons[s] || BookOpen;
  return (
    <span className="subject-icon" style={{ color: colors[s], background: hues[s] }}>
      <Icon size={21} />
    </span>
  );
}
function ticked(label: string, on: boolean, fn: () => void) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-label={label}
      aria-checked={on}
      onClick={fn}
      className={"check " + (on ? "checked" : "")}
    >
      {on && <Check size={15} strokeWidth={3} />}
    </button>
  );
}
function Header({
  name,
  icon: Icon,
  action,
}: {
  name: string;
  icon: typeof Info;
  action?: React.ReactNode;
}) {
  return (
    <div className="cardhead">
      <h2>
        <Icon size={22} />
        {name}
      </h2>
      {action}
    </div>
  );
}
function Modal({
  label,
  close,
  children,
}: {
  label: string;
  close: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      aria-label={label}
    >
      <section className="sheet">
        <div className="cardhead">
          <h2>{label}</h2>
          <button className="icon" onClick={close} aria-label="बंद करें">
            <X />
          </button>
        </div>
        {children}
      </section>
    </dialog>
  );
}
function time(s: string) {
  const [h, m] = s.split(":").map(Number);
  return (h % 12 || 12) + ":" + String(m).padStart(2, "0") + " " + (h < 12 ? "AM" : "PM");
}
function backup(data: Data) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ railprep: 1, data })], { type: "application/json" }),
  );
  a.download = "RailPrep-" + today() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const isDay = (v: unknown): v is string =>
  typeof v === "string" && /^\d{4}-\d\d-\d\d$/.test(v) && !isNaN(Date.parse(v));
function valid(data: Data) {
  return (
    [1, 2].includes(data.stage) &&
    typeof data.name === "string" &&
    [1, 2].every((k) => {
      const st = data.stages[k];
      return (
        !!st.done &&
        !!st.plans &&
        Array.isArray(st.scores) &&
        Object.entries(st.done).every(
          ([id, m]) =>
            topics.some((t) => t.id === id) &&
            isDay(m.day) &&
            isDay(m.next) &&
            Array.isArray(m.reviews) &&
            m.reviews.every(isDay),
        ) &&
        Object.entries(st.plans).every(
          ([d, list]) =>
            isDay(d) &&
            Array.isArray(list) &&
            list.every(
              (s) =>
                typeof s.id === "string" &&
                typeof s.title === "string" &&
                sessionNames[s.sub] &&
                typeof s.done === "boolean" &&
                [s.start, s.end].every((a) => typeof a === "string" && /^\d\d:\d\d$/.test(a)),
            ),
        ) &&
        st.scores.every(
          (s) =>
            typeof s.title === "string" &&
            typeof s.id === "string" &&
            isDay(s.day) &&
            scoreNames[s.sub] &&
            [s.correct, s.wrong, s.total].every((num) => Number.isInteger(num) && num >= 0) &&
            s.total > 0 &&
            s.correct + s.wrong <= s.total,
        )
      );
    })
  );
}
export default function Dashboard() {
  const { data, change, status, retry } = useStudy();
  const [page, go] = useState(0),
    [modal, show] = useState(""),
    [now, date] = useState(""),
    [day, pick] = useState("");
  const [filter, apply] = useState(-1),
    [high, toggleHigh] = useState(false),
    [search, query] = useState(""),
    [open, expand] = useState<string[]>([]);
  const [onlyDue, toggleDue] = useState(false),
    [markId, setMarkId] = useState(""),
    [next, setNext] = useState("");
  const [session, editSession] = useState(emptySession),
    [score, editScore] = useState(emptyScore),
    [err, error] = useState(""),
    [chosen, select] = useState(chapters[0]),
    [notice, notify] = useState(""),
    [name, rename] = useState(""),
    [imported, restore] = useState<Data | null>(null);
  const [range, period] = useState(7);
  const { stages, stage } = data,
    st = stages[stage],
    { done, scores, plans } = st;
  const parts = stage === 1 ? [30, 30, 40] : [35, 35, 50],
    total = stage === 1 ? 100 : 120;
  const n = Object.keys(done).length,
    ratio = pct(n, topics.length);
  const due = topics.filter((t) => done[t.id] && done[t.id].next <= now).length;
  const onDate = (d: string) => plans[d] || defaults(d, stage);
  const planDay = page === 2 ? day : now;
  const sessions = planDay ? onDate(planDay) : [];
  const finished = sessions.filter((s) => s.done).length;
  const allReviews = Object.values(done).reduce((a, m) => a + m.reviews.length, 0);
  const active = topics
    .filter(
      (t) =>
        done[t.id] && (filter === -1 || filter === t.s) && (!onlyDue || done[t.id].next <= now),
    )
    .sort((a, b) => done[a.id].next.localeCompare(done[b.id].next));
  const ordered = chapters
    .filter(
      (c) =>
        (filter === -1 || c.s === filter) &&
        (!high || priority(c, stage)) &&
        [c.hi, c.en, subjects[c.s], ...c.topics.map((t) => t.name)]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase().trim()),
    )
    .sort((a, b) => Number(priority(b, stage)) - Number(priority(a, stage)));
  const priorityList = chapters
    .filter((c) => priority(c, stage))
    .sort((a, b) => (stage === 1 ? b.pair[1] - a.pair[1] : b.single - a.single));
  const displayed = page === 0 && !search ? ordered.slice(0, 6) : ordered;
  const flagged = priority(chosen, stage);
  const filteredScores = scores
    .filter((x) => filter === -1 || x.sub === filter)
    .sort((a, b) => b.day.localeCompare(a.day));
  const history = filteredScores.slice(0, 10).reverse();
  const init = useRef(false);
  useEffect(() => {
    date(today());
    pick(today());
    const update = () => date(today());
    const timer = setInterval(update, 30000);
    const route = () => {
      go(
        Math.max(
          0,
          ["home", "syllabus", "timetable", "revision", "practice"].indexOf(location.hash.slice(1)),
        ),
      );
      apply(-1);
      query("");
      toggleHigh(false);
      toggleDue(false);
      show("");
      window.scrollTo(0, 0);
    };
    if (!init.current) {
      route();
      init.current = true;
    }
    window.addEventListener("popstate", route);
    return () => {
      clearInterval(timer);
      window.removeEventListener("popstate", route);
    };
  }, []);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => notify(""), 2800);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  function navigate(p: number, subject = -1, prior = false) {
    if (p !== page) {
      try {
        window.history.pushState(
          {},
          "",
          "#" + ["home", "syllabus", "timetable", "revision", "practice"][p],
        );
      } catch {
        /* Sandboxed browsers can block history changes. */
      }
    }
    go(p);
    apply(subject);
    query("");
    toggleHigh(prior);
    toggleDue(false);
    if (p === 2) pick(now);
    show("");
    window.scrollTo(0, 0);
  }
  function dialog(id: string) {
    error("");
    show(id);
  }
  function update(part: Partial<Stage>) {
    change({ stages: { ...stages, [stage]: { ...st, ...part } } });
  }
  function toggle(id: string, force = false) {
    const map = { ...done };
    if (map[id]) {
      if (!force && map[id].reviews.length) {
        setMarkId(id);
        dialog("removeMark");
        return;
      }
      delete map[id];
      notify("टॉपिक फिर से बाकी है।");
    } else {
      map[id] = { day: now, reviews: [], next: shift(now, 1) };
      notify("टॉपिक पूरा हुआ। पहला रिवीजन कल है।");
    }
    update({ done: map });
  }
  function revise(id: string, undo = false) {
    const m = review(done[id], now, undo);
    update({ done: { ...done, [id]: m } });
    notify(undo ? "पिछला रिवीजन हटाया गया।" : "अगला रिवीजन " + format(m.next, true) + " को है।");
  }
  function record(list: Session[], d = planDay) {
    update({ plans: { ...plans, [d]: [...list].sort((a, b) => a.start.localeCompare(b.start)) } });
  }
  function saveSession(e: FormEvent) {
    e.preventDefault();
    if (!session.title.trim()) return error("सेशन का नाम लिखें।");
    if (session.end <= session.start) return error("समाप्ति का समय शुरुआत के बाद रखें।");
    const rest = sessions.filter((s) => s.id !== session.id);
    if (rest.some((s) => s.start < session.end && s.end > session.start))
      return error("इस समय पहले से एक सेशन है। कोई दूसरा समय चुनें।");
    record([...rest, { ...session, title: session.title.trim(), id: session.id || makeId() }]);
    show("");
    notify("टाइमटेबल सेव हो गया।");
  }
  function saveScore(e: FormEvent) {
    e.preventDefault();
    if (
      score.correct + score.wrong > score.total ||
      score.total <= 0 ||
      score.correct < 0 ||
      score.wrong < 0
    )
      return error("सही और गलत उत्तरों का जोड़ कुल प्रश्नों से अधिक नहीं हो सकता।");
    if (!score.day || score.day > now) return error("आज या उससे पहले की तारीख चुनें।");
    update({
      scores: [
        { ...score, title: score.title.trim() || scoreNames[score.sub], id: score.id || makeId() },
        ...scores.filter((x) => x.id !== score.id),
      ],
    });
    show("");
    notify("स्कोर सेव हो गया।");
  }
  function evidence(c: Chapter) {
    select(c);
    dialog("source");
  }
  function close() {
    show("");
  }
  function scoreModal(s?: Score) {
    const sub = filter === -1 ? 3 : filter;
    editScore(s || { ...emptyScore, day: now, sub, total: parts[sub] || total });
    dialog("score");
  }
  const switcher = (
    <div className="switcher" aria-label="परीक्षा चरण">
      {[1, 2].map((k) => (
        <button
          key={k}
          aria-pressed={stage === k}
          onClick={() => {
            if (stage !== k) {
              change({ stage: k });
              expand([]);
              apply(-1);
              query("");
              toggleHigh(false);
              notify("CBT-" + k + " की अलग प्रगति दिखाई जा रही है।");
            }
          }}
        >
          CBT-{k}
        </button>
      ))}
    </div>
  );
  const filters = (
    <div className="filters">
      {["सभी विषय", ...subjects].map((s, i) => (
        <button key={s} aria-pressed={filter === i - 1} onClick={() => apply(i - 1)}>
          {s}
        </button>
      ))}
    </div>
  );
  const progress = (
    <section className="card progress">
      <Header
        icon={ChartPie}
        name="सिलेबस प्रगति"
        action={
          <button className="textbtn" onClick={() => navigate(1)}>
            पूरा सिलेबस
          </button>
        }
      />
      <div className="progressbody">
        <div className="ringbox">
          <svg
            viewBox="0 0 130 130"
            className="ring"
            role="img"
            aria-label={"कुल प्रगति " + ratio + "%"}
          >
            <circle cx="65" cy="65" r="57" stroke="#eeeefa" strokeWidth="12" fill="none" />
            <circle
              cx="65"
              cy="65"
              r="57"
              pathLength="100"
              strokeDasharray={(100 * n) / topics.length + " 100"}
              transform="rotate(-90 65 65)"
              strokeWidth="12"
              stroke={n ? "#6550e8" : "none"}
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <div>
            <strong>{ratio}%</strong>
            <span>कुल प्रगति</span>
          </div>
        </div>
        <div className="bySubject">
          {subjects.map((v, i) => {
            const list = topics.filter((t) => t.s === i),
              completed = list.filter((t) => done[t.id]).length;
            return (
              <button className="subjectrow" key={v} onClick={() => navigate(1, i)}>
                <SubjectIcon s={i} />
                <div>
                  <div className="line">
                    <b>{v}</b>
                    <span>
                      <b>{completed}</b> / {list.length}
                    </span>
                  </div>
                  <div className="track">
                    <i
                      style={{
                        background: colors[i],
                        width: (100 * completed) / list.length + "%",
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <div className="summarystrip">
        <span>
          <CheckCircle2 />
          {n}/{topics.length} टॉपिक पूरे
        </span>
        <button onClick={() => navigate(3)}>
          <RefreshCcw />
          {due} रिवीजन बाकी
        </button>
        <button onClick={() => navigate(4)}>
          <Target />
          {scores.length} टेस्ट
        </button>
      </div>
    </section>
  );
  const timetable = (
    <section className="card plans">
      <Header
        name={page === 0 ? "आज का टाइमटेबल" : format(day || "2000-01-01")}
        icon={CalendarDays}
        action={
          page === 0 ? (
            <button className="textbtn" onClick={() => navigate(2)}>
              <Pencil size={15} /> एडिट करें
            </button>
          ) : (
            <button
              className="primary"
              onClick={() => {
                editSession(emptySession);
                dialog("session");
              }}
            >
              <Plus />
              सेशन जोड़ें
            </button>
          )
        }
      />
      {page === 2 && (
        <p className="muted">
          सभी समय IST में हैं।{" "}
          {plans[day]
            ? "इस तारीख का प्लान सेव है।"
            : "यह सुझाया हुआ प्लान है। इसे अपने समय के हिसाब से बदलें।"}
        </p>
      )}
      <div className="sessions">
        {sessions.map((s) => (
          <div className={"session " + (s.done ? "complete" : "")} key={s.id}>
            <div className="clock">
              {time(s.start)}
              {page === 2 && <small>{time(s.end)}</small>}
            </div>
            <span className="marker" style={{ background: colors[s.sub] }} />
            <div className="sessionname">
              <strong>{s.title}</strong>
              <small>
                {sessionNames[s.sub]}
                {page === 0 &&
                  " · " +
                    String(
                      (Date.parse("2020-01-01T" + s.end + "Z") -
                        Date.parse("2020-01-01T" + s.start + "Z")) /
                        60000,
                    ) +
                    " मिनट"}
              </small>
            </div>
            {page === 2 && (
              <button
                className="icon"
                aria-label={s.title + " एडिट करें"}
                onClick={() => {
                  editSession(s);
                  dialog("session");
                }}
              >
                <Pencil />
              </button>
            )}
            {ticked(s.title + " सेशन", s.done, () =>
              record(sessions.map((x) => (s.id === x.id ? { ...x, done: !x.done } : x))),
            )}
          </div>
        ))}
      </div>
      {!sessions.length && (
        <div className="empty">
          इस दिन कोई सेशन नहीं है।{" "}
          <button
            className="textbtn"
            onClick={() => {
              editSession(emptySession);
              dialog("session");
            }}
          >
            सेशन जोड़ें
          </button>
        </div>
      )}
      {page === 2 && (
        <div className="bottomline">
          <b>
            {finished} / {sessions.length} सेशन पूरे
          </b>
          <button className="textbtn" onClick={() => dialog("copy")}>
            अगले दिन के लिए कॉपी करें
          </button>
        </div>
      )}
    </section>
  );
  const checklist = (
    <section className="card checklist">
      <Header
        name={page === 0 ? "टॉपिक चेकलिस्ट" : "अध्याय और टॉपिक"}
        icon={ClipboardList}
        action={
          <button
            className={"priorityBtn " + (high ? "priorityOn" : "")}
            aria-pressed={high}
            onClick={() => toggleHigh(!high)}
          >
            <Flame size={16} /> {stage === 1 ? "High Priority" : "PYQ फोकस"}
          </button>
        }
      />
      {page === 1 && (
        <label className="search">
          <Search size={19} />
          <input
            type="search"
            placeholder="अध्याय या टॉपिक खोजें…"
            value={search}
            onChange={(e) => query(e.target.value)}
          />
        </label>
      )}
      {filters}
      {page === 1 && (
        <div className="smallrow">
          <span>{ordered.length} अध्याय</span>
          <button
            className="textbtn"
            onClick={() => expand(open.length ? [] : ordered.map((c) => c.id))}
          >
            {open.length ? "सभी बंद करें" : "सभी खोलें"}
          </button>
        </div>
      )}
      {!displayed.length && (
        <div className="empty">
          कोई अध्याय नहीं मिला।{" "}
          <button
            className="textbtn"
            onClick={() => {
              apply(-1);
              query("");
              toggleHigh(false);
            }}
          >
            फ़िल्टर हटाएँ
          </button>
        </div>
      )}
      {displayed.map((c) => {
        const isOpen = open.includes(c.id) || !!search.trim(),
          num = c.topics.filter((t) => done[t.id]).length;
        return (
          <div key={c.id} className={"chapter " + (isOpen ? "expanded" : "")}>
            <div className="chapterrow">
              <button
                className="chapterbutton"
                aria-expanded={isOpen}
                onClick={() => {
                  if (search.trim()) query("");
                  expand(isOpen ? open.filter((id) => id !== c.id) : [...open, c.id]);
                }}
              >
                <SubjectIcon s={c.s} />
                <div>
                  <strong>{c.hi}</strong>
                  <small>{c.en}</small>
                </div>
              </button>
              {priority(c, stage) && (
                <button
                  className="tag"
                  onClick={() => evidence(c)}
                  aria-label={c.hi + " का PYQ स्रोत"}
                >
                  <Flame size={14} fill="currentColor" />
                  {stage === 1 ? "PYQ" : "1 पेपर"}
                </button>
              )}
              <span className={num === c.topics.length ? "green" : ""}>
                {num}/{c.topics.length}
              </span>
              <button
                className="icon"
                aria-label={c.hi + " सूची"}
                onClick={() => {
                  query("");
                  expand(isOpen ? open.filter((id) => id !== c.id) : [...open, c.id]);
                }}
              >
                {isOpen ? <ChevronUp /> : <ChevronDown />}
              </button>
            </div>
            {isOpen && (
              <div className="topiclist">
                {c.topics.map((t) => (
                  <button
                    key={t.id}
                    role="checkbox"
                    aria-checked={!!done[t.id]}
                    className={"topic " + (done[t.id] ? "complete" : "")}
                    onClick={() => toggle(t.id)}
                  >
                    <span className={"check " + (done[t.id] ? "checked" : "")}>
                      {done[t.id] && <Check size={15} />}
                    </span>
                    <span>{t.name}</span>
                    {done[t.id] && <small>{format(done[t.id].day, true)}</small>}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
      {page === 0 && (
        <button className="all" onClick={() => navigate(1, filter, high)}>
          सभी {ordered.length} अध्याय देखें
        </button>
      )}
    </section>
  );
  const focus = (
    <section className="card focus">
      <Header
        name={stage === 1 ? "PYQ ट्रेंड्स" : "PYQ से फोकस"}
        icon={Flame}
        action={
          <button
            className="icon"
            aria-label="PYQ का आधार"
            onClick={() => evidence(priorityList[0])}
          >
            <Info />
          </button>
        }
      />
      <p className="muted">
        {stage === 1
          ? "CEN 06/2025 · चुने हुए अध्यायों में प्रश्नों की संख्या"
          : "CEN 06/2025 · CBT-2 के एक पेपर में प्रश्न"}
      </p>
      {priorityList.slice(0, 5).map((c) => {
        const value = stage === 1 ? c.pair[1] : c.single;
        return (
          <button key={c.id} className="trend" onClick={() => evidence(c)}>
            <div className="line">
              <span>{c.hi}</span>
              <b>{value}</b>
            </div>
            <div className="track">
              <i
                style={{
                  width:
                    (100 * value) /
                      (stage === 1 ? priorityList[0].pair[1] : priorityList[0].single) +
                    "%",
                  background: colors[c.s],
                }}
              />
            </div>
          </button>
        );
      })}
      <button className="all" onClick={() => navigate(1, -1, true)}>
        चुने हुए अध्याय देखें
      </button>
    </section>
  );
  const recent = now
      ? Array.from({ length: range }, (_, idx) => shift(now, 1 - range + idx)).map((d) => ({
          day: d,
          count: topics.filter((t) => done[t.id]?.day === d).length,
        }))
      : [],
    peak = Math.max(3, ...recent.map((r) => r.count));
  const weekly = (
    <section className="card">
      <Header
        name="पढ़ाई का ग्राफ़"
        icon={Activity}
        action={
          <select
            aria-label="दिन चुनें"
            className="mini"
            value={range}
            onChange={(e) => period(+e.target.value)}
          >
            <option value={7}>7 दिन</option>
            <option value={14}>14 दिन</option>
          </select>
        }
      />
      <p className="muted">
        पिछले {range} दिन में {recent.reduce((x, y) => x + y.count, 0)} टॉपिक पूरे
      </p>
      <div className="weekly">
        {recent.map((r) => (
          <div key={r.day} title={format(r.day)}>
            <span>{r.count}</span>
            <i style={{ height: (100 * r.count) / peak + "px" }} />
            <small>
              {range === 7
                ? new Intl.DateTimeFormat("hi-IN", { weekday: "short", timeZone: "UTC" }).format(
                    new Date(r.day),
                  )
                : r.day.slice(-2)}
            </small>
          </div>
        ))}
      </div>
    </section>
  );
  const pattern = (
    <div className="pattern">
      <p>RRB NTPC Graduate · CEN 06/2025</p>
      <table>
        <thead>
          <tr>
            <th>विषय</th>
            <th>CBT-1</th>
            <th>CBT-2</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((s, i) => (
            <tr key={s}>
              <td>
                {s}
                <small>{english[i]}</small>
              </td>
              <td>{i === 2 ? 40 : 30}</td>
              <td>{i === 2 ? 50 : 35}</td>
            </tr>
          ))}
          <tr>
            <th>कुल प्रश्न</th>
            <th>100</th>
            <th>120</th>
          </tr>
        </tbody>
      </table>
      <p>
        दोनों में 90 मिनट। स्क्राइब के पात्र अभ्यर्थियों के लिए 120 मिनट। हर सही उत्तर पर 1 अंक और
        हर गलत उत्तर पर ⅓ अंक की कटौती। विषयवार संख्या सांकेतिक है।
      </p>
      <p>
        दोनों चरणों के मुख्य विषय समान हैं। रिवीजन और अभ्यास के लिए अध्यायों को छोटे टॉपिक में बाँटा
        गया है। हर चरण का रिकॉर्ड अलग है।
      </p>
      <a href={official + (stage === 1 ? 18 : 19)} target="_blank" rel="noreferrer">
        <Link2 size={16} /> RRB की आधिकारिक सूचना · पृ. 18–19
      </a>
    </div>
  );
  if (!now || status === "loading" || status === "failed")
    return (
      <main className="loading">
        <BookOpen size={38} />
        <h2>RailPrep</h2>
        {status === "failed" ? (
          <>
            <p>सेव की हुई प्रगति नहीं खुली। अपना कनेक्शन जाँचें।</p>
            <button className="primary" onClick={retry}>
              फिर कोशिश करें
            </button>
          </>
        ) : (
          <p>आपका डैशबोर्ड खुल रहा है…</p>
        )}
      </main>
    );
  return (
    <>
      <header>
        <div className="wrap navwrap">
          <button className="logo" onClick={() => navigate(0)}>
            <svg viewBox="0 0 44 44" fill="none">
              <rect width="44" height="44" rx="13" fill="#6049e6" />
              <path
                d="M7 28Q16 9 27 9H37L33 15H26L19 21H34L31 25H14L12 28H29L26 32H8Q5 32 7 28Z"
                fill="white"
              />
              <path d="M9 36H23" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            Rail<span>Prep</span>
          </button>
          <nav>
            {pages.map((v, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={v}
                  className={page === i ? "active" : ""}
                  aria-current={page === i ? "page" : undefined}
                  onClick={() => navigate(i)}
                >
                  <Icon size={19} />
                  {v}
                </button>
              );
            })}
          </nav>
          <div className="profile">
            <button className="icon bell" aria-label="रिमाइंडर" onClick={() => dialog("alerts")}>
              <Bell />
              {due || onDate(now).some((s) => !s.done) ? <i /> : null}
            </button>
            <div className="divider" />
            <button
              className="account"
              aria-label="प्रोफाइल और बैकअप"
              onClick={() => {
                rename(data.name);
                restore(null);
                dialog("profile");
              }}
            >
              <span className="avatar">
                {data.name === "विद्यार्थी"
                  ? "RP"
                  : data.name
                      .trim()
                      .split(/\s+/)
                      .map((s) => s[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()}
              </span>
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        {["error", "conflict", "temporary"].includes(status) && (
          <div role="alert" className="warning">
            {status === "temporary"
              ? "ब्राउज़र में सेव नहीं हो पाया। बैकअप डाउनलोड करें।"
              : status === "conflict"
                ? "दूसरी विंडो में बदलाव हुए हैं। अपना बैकअप लेकर पेज फिर से खोलें।"
                : "बदलाव सेव नहीं हुए।"}
            <button onClick={() => backup(data)}>बैकअप</button>
            {status === "error" && <button onClick={retry}>फिर प्रयास करें</button>}
            {status === "conflict" && <button onClick={() => location.reload()}>रीलोड</button>}
          </div>
        )}
        {page === 0 ? (
          <div className="hero">
            <Landscape />
            <div className="herotext">
              <div className="date">
                <CalendarDays size={17} />
                {format(now)}
              </div>
              <h1>RRB NTPC Graduate</h1>
              <div className="switchrow">
                {switcher}
                <button className="patternbtn" onClick={() => dialog("pattern")}>
                  {total} प्रश्न <i /> 90 मिनट <Info size={16} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="sectiontitle">
            <div>
              <span>RRB NTPC Graduate</span>
              <h1>{pages[page]}</h1>
            </div>
            {switcher}
          </div>
        )}
        {page === 0 && (
          <div className="grid">
            {progress}
            {timetable}
            {checklist}
            <div className="stack">
              {focus}
              {weekly}
            </div>
          </div>
        )}
        {page === 1 && (
          <div className="grid syllabus">
            {checklist}
            <div className="stack">
              <section className="card">
                <Header name="परीक्षा पैटर्न" icon={GraduationCap} />
                {pattern}
              </section>
              {focus}
            </div>
          </div>
        )}
        {page === 2 && (
          <div className="grid">
            <div className="stack">
              <section className="card datebar">
                <button
                  className="icon"
                  aria-label="पिछला दिन"
                  onClick={() => pick(shift(day, -1))}
                >
                  <ChevronLeft />
                </button>
                <input
                  aria-label="प्लान की तारीख"
                  type="date"
                  value={day}
                  onChange={(e) => e.target.value && pick(e.target.value)}
                />
                <button className="icon" aria-label="अगला दिन" onClick={() => pick(shift(day, 1))}>
                  <ChevronRight />
                </button>
                <button className="textbtn" onClick={() => pick(now)}>
                  आज
                </button>
              </section>
              {timetable}
            </div>
            <div className="stack">
              {weekly}
              <section className="card">
                <Header name="सेशन की प्रगति" icon={CalendarCheck2} />
                <div className="bigvalue">
                  {finished} / {sessions.length}
                </div>
                <div className="track">
                  <i style={{ width: pct(finished, sessions.length) + "%" }} />
                </div>
                <p>सेशन का चेकबॉक्स आपकी दिनचर्या के लिए है। सिलेबस में टॉपिक अलग से पूरा करें।</p>
                <button className="all" onClick={() => navigate(1)}>
                  सिलेबस खोलें
                </button>
              </section>
            </div>
          </div>
        )}
        {page === 3 && (
          <div className="grid">
            <section className="card">
              <Header
                name="रिवीजन सूची"
                icon={RefreshCcw}
                action={
                  <button
                    className={"priorityBtn " + (onlyDue ? "priorityOn" : "")}
                    onClick={() => toggleDue(!onlyDue)}
                  >
                    {onlyDue ? "सभी दिखाएँ" : "आज बाकी"} · {due}
                  </button>
                }
              />
              {filters}
              {!active.length && (
                <div className="empty">
                  <CalendarClock size={34} />
                  <h3>
                    {!n ? "अभी कोई टॉपिक पूरा नहीं हुआ" : "इस फ़िल्टर में कोई रिवीजन नहीं है"}
                  </h3>
                  <p>
                    {!n
                      ? "टॉपिक पूरा करने पर वह यहाँ अपने आप जुड़ जाएगा।"
                      : "दूसरा विषय चुनें या सभी रिवीजन देखें।"}
                  </p>
                  <button
                    className="primary"
                    onClick={() => {
                      if (n) {
                        apply(-1);
                        toggleDue(false);
                      } else navigate(1);
                    }}
                  >
                    {n ? "सभी दिखाएँ" : "सिलेबस खोलें"}
                  </button>
                </div>
              )}
              {active.map((t) => {
                const m = done[t.id];
                return (
                  <div className="revision" key={t.id}>
                    <div className="row">
                      <SubjectIcon s={t.s} />
                      <div>
                        <b>{t.name}</b>
                        <small>
                          {t.chapter} · {m.reviews.length} बार दोहराया
                        </small>
                      </div>
                    </div>
                    <div className="actions">
                      <button
                        className={"textbtn " + (m.next <= now ? "orange" : "")}
                        onClick={() => {
                          setNext(m.next);
                          setMarkId(t.id);
                          dialog("revision");
                        }}
                      >
                        <CalendarDays size={16} />
                        {m.next === now ? "आज" : format(m.next, true)}
                      </button>
                      {m.reviews.length > 0 && (
                        <button
                          className="icon"
                          title="पिछला रिवीजन हटाएँ"
                          aria-label="पिछला रिवीजन हटाएँ"
                          onClick={() => revise(t.id, true)}
                        >
                          <RotateCcw />
                        </button>
                      )}
                      <button
                        className="secondary"
                        onClick={() => revise(t.id)}
                        disabled={m.reviews.at(-1) === now}
                      >
                        {m.reviews.at(-1) === now ? "आज दोहराया" : "दोहरा लिया"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
            <div className="stack">
              <section className="card">
                <Header name="रिवीजन का क्रम" icon={History} />
                <div className="bigvalue">
                  {allReviews} <small>कुल रिवीजन</small>
                </div>
                <p>
                  पहली बार टॉपिक पूरा करने के एक दिन बाद उसे दोहराएँ। फिर हर रिवीजन के बाद अगला
                  अंतराल बढ़ेगा।
                </p>
                <div className="intervals">
                  {intervals.map((n) => (
                    <span key={n}>{n} दिन</span>
                  ))}
                </div>
                <p>इसके बाद हर 30 दिन पर रिवीजन होगा। तारीख पर टैप करके इसे बदलें।</p>
              </section>
              {weekly}
            </div>
          </div>
        )}
        {page === 4 && (
          <div className="grid">
            <section className="card">
              <Header
                name="प्रैक्टिस स्कोर"
                icon={Target}
                action={
                  <button className="primary" onClick={() => scoreModal()}>
                    <Plus />
                    स्कोर जोड़ें
                  </button>
                }
              />
              {filters}
              {!filteredScores.length && (
                <div className="empty">
                  <NotebookPen size={38} />
                  <h3>पहला स्कोर दर्ज करें</h3>
                  <p>
                    Mock Test या विषयवार अभ्यास के सही और गलत उत्तर भरें। ⅓ Negative Marking के साथ
                    स्कोर अपने आप निकलेगा।
                  </p>
                  <button className="secondary" onClick={() => scoreModal()}>
                    नया स्कोर
                  </button>
                </div>
              )}
              {filteredScores.map((x) => (
                <div className="score" key={x.id}>
                  <div>
                    <strong>{x.title}</strong>
                    <small>
                      {format(x.day, true)} · {scoreNames[x.sub]}
                    </small>
                    <small>
                      {x.correct} सही · {x.wrong} गलत · {x.total - x.correct - x.wrong} छोड़े
                    </small>
                  </div>
                  <b>
                    {net(x)} / {x.total}
                  </b>
                  <button
                    className="icon"
                    aria-label={x.title + " स्कोर बदलें"}
                    onClick={() => scoreModal(x)}
                  >
                    <Pencil />
                  </button>
                </div>
              ))}
            </section>
            <div className="stack">
              <section className="card">
                <Header name="स्कोर ग्राफ़" icon={TrendingUp} />
                <p className="muted">पिछले 10 टेस्ट · कुल अंकों का प्रतिशत</p>
                {history.length ? (
                  <div className="weekly scorebars">
                    {history.map((s, i) => (
                      <div key={s.id} title={s.title + " · " + format(s.day, true)}>
                        <span>{Math.round((net(s) * 100) / s.total)}%</span>
                        <i
                          style={{
                            height: Math.abs((net(s) * 100) / s.total) + "px",
                            background: net(s) < 0 ? "#e87550" : colors[s.sub] || colors[0],
                          }}
                        />
                        <small>{i + 1}</small>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>टेस्ट का स्कोर जोड़ने पर ग्राफ़ दिखेगा।</p>
                )}
                <div className="bottomline">
                  <span>औसत Accuracy</span>
                  <b>
                    {filteredScores.length
                      ? pct(
                          filteredScores.reduce((x, y) => x + y.correct, 0),
                          filteredScores.reduce((x, y) => x + y.correct + y.wrong, 0),
                        ) + "%"
                      : "—"}
                  </b>
                </div>
              </section>
              {weekly}
            </div>
          </div>
        )}
        <footer>
          <button className="textbtn" onClick={() => dialog("pattern")}>
            <GraduationCap size={17} />
            परीक्षा पैटर्न व स्रोत
          </button>
          <span>
            {local() ? <HardDrive size={17} /> : <CloudCheck size={17} />}
            {status === "saving"
              ? "सेव हो रहा है…"
              : status === "ok"
                ? local()
                  ? "इस ब्राउज़र में सेव है"
                  : "प्रगति सेव है"
                : "सेव नहीं हुआ"}
          </span>
        </footer>
      </main>
      {notice && (
        <div className="toast" role="status">
          <CheckCircle2 size={19} />
          {notice}
        </div>
      )}
      {modal === "pattern" && (
        <Modal label="परीक्षा पैटर्न" close={close}>
          {pattern}
        </Modal>
      )}
      {modal === "alerts" && (
        <Modal label="आज के रिमाइंडर" close={close}>
          <p>
            {format(now)} · CBT-{stage}
          </p>
          <button className="alertitem" onClick={() => navigate(2)}>
            <CalendarCheck2 />
            {onDate(now).filter((s) => !s.done).length} स्टडी सेशन बाकी हैं
            <ChevronRight />
          </button>
          <button
            className="alertitem"
            onClick={() => {
              navigate(3);
              toggleDue(true);
            }}
          >
            <RefreshCcw />
            {due} रिवीजन बाकी हैं
            <ChevronRight />
          </button>
        </Modal>
      )}
      {modal === "source" && (
        <Modal label="PYQ का आधार" close={close}>
          <h3>{chosen.hi}</h3>
          {stage === 1 && flagged ? (
            <>
              <div className="evidence">
                <div>
                  CEN 05/2024 <b>{chosen.pair[0]} प्रश्न</b>
                </div>
                <div>
                  CEN 06/2025 <b>{chosen.pair[1]} प्रश्न</b>
                </div>
              </div>
              <p>
                PYQArena के Graduate CBT-1 संग्रह में इन दो भर्ती चक्रों के अध्यायवार प्रश्न गिने गए
                हैं। {chosen.part && "इस अध्याय में गिनती केवल " + chosen.part + " की है।"} अलग-अलग
                चक्रों में शिफ्ट की संख्या अलग है।
              </p>
              <p>
                दोनों संग्रहों में बार-बार दिखे अध्याय चुनने के लिए हमने पहले में कम से कम 90 और
                दूसरे में 45 प्रश्न की सीमा रखी है। यह पूरे अध्याय का संकेत है।
              </p>
              <a target="_blank" rel="noreferrer" href={trend}>
                <Link2 size={16} />
                PYQArena · दोनों चक्रों की तालिका
              </a>
            </>
          ) : (
            <p>
              QMaths के CEN 06/2025 के एक Graduate CBT-2 पेपर में <b>{chosen.part || chosen.hi}</b>{" "}
              से {chosen.single} प्रश्न मिले। एक ही पेपर में कम से कम 3 प्रश्न वाले चुने हुए टॉपिक
              फोकस सूची में हैं। इसे कई साल का ट्रेंड न मानें।
            </p>
          )}
          <p>
            <a target="_blank" rel="noreferrer" href={paper(chosen.s, stage)}>
              <Link2 size={16} />
              QMaths · CBT-{stage} विषयवार प्रश्नपत्र
            </a>
          </p>
          <p className="muted">
            स्रोतों के वर्गीकरण में अंतर हो सकता है। ये निजी संग्रह हैं। RRB ने अध्यायवार वेटेज तय
            नहीं किया है।
          </p>
          <button
            className="primary wide"
            onClick={() => {
              navigate(1, chosen.s);
              query(chosen.hi);
              expand([chosen.id]);
            }}
          >
            अध्याय खोलें
          </button>
        </Modal>
      )}
      {modal === "session" && (
        <Modal label={session.id ? "सेशन एडिट करें" : "नया स्टडी सेशन"} close={close}>
          <p>
            {format(planDay)} · CBT-{stage}
          </p>
          <form onSubmit={saveSession}>
            <label>
              विषय
              <select
                value={session.sub}
                onChange={(e) => editSession({ ...session, sub: +e.target.value })}
              >
                {sessionNames.map((s, i) => (
                  <option key={s} value={i}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label>
              सेशन का नाम
              <input
                required
                maxLength={80}
                list="lessons"
                value={session.title}
                placeholder="जैसे प्रतिशत के 20 सवाल"
                onChange={(e) => editSession({ ...session, title: e.target.value })}
              />
            </label>
            <datalist id="lessons">
              {chapters
                .filter((c) => c.s === session.sub)
                .map((c) => (
                  <option key={c.id}>{c.hi}</option>
                ))}
            </datalist>
            <div className="fields">
              <label>
                शुरुआत
                <input
                  type="time"
                  required
                  value={session.start}
                  onChange={(e) => editSession({ ...session, start: e.target.value })}
                />
              </label>
              <label>
                समाप्ति
                <input
                  type="time"
                  required
                  value={session.end}
                  onChange={(e) => editSession({ ...session, end: e.target.value })}
                />
              </label>
            </div>
            {err && <p role="alert">{err}</p>}
            <div className="formbuttons">
              {session.id && (
                <button type="button" className="delete" onClick={() => dialog("deleteSession")}>
                  <Trash2 size={17} />
                  हटाएँ
                </button>
              )}
              <button className="primary">सेव करें</button>
            </div>
          </form>
        </Modal>
      )}
      {modal === "copy" && (
        <Modal label="प्लान कॉपी करें" close={close}>
          <p>{format(shift(day, 1))} के सेशन इस प्लान से बदल जाएँगे। सभी चेकबॉक्स खाली रहेंगे।</p>
          <button
            className="primary wide"
            onClick={() => {
              const d = shift(day, 1);
              record(
                sessions.map((s) => ({ ...s, done: false })),
                d,
              );
              pick(d);
              close();
              notify("प्लान कॉपी हो गया।");
            }}
          >
            कॉपी करें
          </button>
        </Modal>
      )}
      {modal === "revision" && (
        <Modal label="रिवीजन की तारीख" close={close}>
          <p>{topics.find((t) => t.id === markId)?.name}</p>
          <label>
            अगला रिवीजन
            <input type="date" min={now} value={next} onChange={(e) => setNext(e.target.value)} />
          </label>
          <p>
            पिछले रिवीजन ·{" "}
            {done[markId].reviews.map((d) => format(d, true)).join(", ") || "अभी कोई नहीं"}
          </p>
          <button
            className="primary wide"
            disabled={!next || next < now}
            onClick={() => {
              update({ done: { ...done, [markId]: { ...done[markId], next } } });
              close();
            }}
          >
            सेव करें
          </button>
        </Modal>
      )}
      {modal === "score" && (
        <Modal label={score.id ? "स्कोर एडिट करें" : "स्कोर जोड़ें"} close={close}>
          <form onSubmit={saveScore}>
            <div className="fields">
              <label>
                टेस्ट का प्रकार
                <select
                  value={score.sub}
                  onChange={(e) => {
                    const sub = +e.target.value;
                    editScore({ ...score, sub, total: parts[sub] || total });
                  }}
                >
                  {scoreNames.map((s, i) => (
                    <option key={s} value={i}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                तारीख
                <input
                  type="date"
                  required
                  value={score.day}
                  max={now}
                  onChange={(e) => editScore({ ...score, day: e.target.value })}
                />
              </label>
            </div>
            <label>
              टेस्ट का नाम
              <input
                maxLength={75}
                placeholder={scoreNames[score.sub]}
                value={score.title}
                onChange={(e) => editScore({ ...score, title: e.target.value })}
              />
            </label>
            <div className="fields">
              {(["total", "correct", "wrong"] as const).map((k, i) => (
                <label key={k}>
                  {["कुल प्रश्न", "सही", "गलत"][i]}
                  <input
                    type="number"
                    inputMode="numeric"
                    min={i ? 0 : 1}
                    max={1000}
                    required
                    value={score[k] === -1 ? "" : score[k]}
                    onFocus={(e) => e.currentTarget.select()}
                    onChange={(e) =>
                      editScore({ ...score, [k]: e.target.value === "" ? -1 : +e.target.value })
                    }
                  />
                </label>
              ))}
            </div>
            <div className="calc">
              <span>स्कोर · ⅓ कटौती सहित</span>
              <b>
                {score.total >= 1 &&
                score.correct >= 0 &&
                score.wrong >= 0 &&
                score.correct + score.wrong <= score.total
                  ? net(score) + " / " + score.total
                  : "—"}
              </b>
            </div>
            {err && <p role="alert">{err}</p>}
            <div className="formbuttons">
              {score.id && (
                <button type="button" className="delete" onClick={() => dialog("deleteScore")}>
                  <Trash2 size={16} />
                  हटाएँ
                </button>
              )}
              <button className="primary">स्कोर सेव करें</button>
            </div>
          </form>
        </Modal>
      )}
      {["deleteSession", "deleteScore", "removeMark"].includes(modal) && (
        <Modal label="हटाने की पुष्टि करें" close={close}>
          <p>
            {modal === "deleteSession"
              ? "इस दिन से यह सेशन हट जाएगा।"
              : modal === "deleteScore"
                ? "यह टेस्ट और इसका स्कोर हट जाएगा।"
                : "इस टॉपिक के सभी रिवीजन भी हट जाएँगे।"}
          </p>
          <div className="formbuttons">
            <button className="secondary" onClick={close}>
              रद्द करें
            </button>
            <button
              className="primary danger"
              onClick={() => {
                if (modal === "deleteSession") record(sessions.filter((s) => s.id !== session.id));
                else if (modal === "deleteScore")
                  update({ scores: scores.filter((x) => x.id !== score.id) });
                else toggle(markId, true);
                close();
              }}
            >
              हटाएँ
            </button>
          </div>
        </Modal>
      )}
      {modal === "profile" && (
        <Modal label="प्रोफाइल और बैकअप" close={close}>
          <div className="row">
            <span className="avatar">
              <GraduationCap />
            </span>
            <b>{data.name}</b>
          </div>
          <div className="fields">
            <label>
              आपका नाम
              <input value={name} maxLength={45} onChange={(e) => rename(e.target.value)} />
            </label>
            <button
              className="secondary"
              disabled={!name.trim() || name === data.name}
              onClick={() => {
                change({ name: name.trim() });
                notify("नाम सेव हो गया।");
              }}
            >
              सेव करें
            </button>
          </div>
          <p>
            {local()
              ? "बदलाव इस फ़ाइल के लिए इसी ब्राउज़र में सेव होते हैं। डिवाइस या फ़ाइल बदलने से पहले बैकअप लें।"
              : "आपकी प्रगति इस निजी साइट पर आपके खाते से जुड़ी है।"}{" "}
            बैकअप में CBT-1 और CBT-2 दोनों का रिकॉर्ड होगा।
          </p>
          <button className="alertitem" onClick={() => backup(data)}>
            <Download />
            बैकअप डाउनलोड करें
          </button>
          <label className="alertitem file">
            <Upload />
            बैकअप से वापस लाएँ
            <input
              type="file"
              accept="application/json,.json"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  error("");
                  if (file.size > 1200000) throw Error();
                  const obj = JSON.parse(await file.text());
                  if (obj.railprep !== 1 || !valid(obj.data)) throw Error();
                  restore(obj.data);
                } catch {
                  restore(null);
                  error("यह मान्य RailPrep बैकअप नहीं है।");
                }
              }}
            />
          </label>
          {err && <p role="alert">{err}</p>}
          {imported && (
            <>
              <p>दोनों चरणों का मौजूदा रिकॉर्ड चुने गए बैकअप से बदल जाएगा।</p>
              <button
                className="primary wide"
                onClick={() => {
                  change(imported);
                  navigate(0);
                  notify("बैकअप लोड हो गया।");
                }}
              >
                रिकॉर्ड बदलें
              </button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}
