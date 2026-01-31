// React 50 Questions – ALL IN ONE FILE (UNGROUPED)
import React, { useState, useEffect } from "react";

// 1. Counter
export function Q1_Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)} disabled={count === 0}>-</button>
      <p>{count}</p>
    </div>
  );
}

// 2. Disable decrement at zero (already handled above)

// 3. Show limit message
export function Q3_Limit() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>+</button>
      <p>{count}</p>
      {count > 10 && <p>Count reached limit</p>}
    </div>
  );
}

// 4. Light/Dark text toggle
export function Q4_Theme() {
  const [dark, setDark] = useState(false);
  return (
    <p style={{ color: dark ? "white" : "black", background: "gray" }}>
      Text
      <button onClick={() => setDark(!dark)}>Toggle</button>
    </p>
  );
}

// 5. Greeting based on time
export function Q5_Greeting() {
  const hour = new Date().getHours();
  return <h3>{hour < 12 ? "Good Morning" : "Good Evening"}</h3>;
}

// 6. Show input length
export function Q6_InputLength() {
  const [text, setText] = useState("");
  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} />
      <p>{text.length}</p>
    </div>
  );
}

// 7. Limit input to 20 chars
export function Q7_LimitInput() {
  const [text, setText] = useState("");
  return <input maxLength={20} value={text} onChange={e => setText(e.target.value)} />;
}

// 8. Remaining characters
export function Q8_Remaining() {
  const [text, setText] = useState("");
  return (
    <div>
      <input maxLength={20} value={text} onChange={e => setText(e.target.value)} />
      <p>{20 - text.length}</p>
    </div>
  );
}

// 9. Display list from array
export function Q9_List() {
  const items = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
  return items.map(i => <p key={i.id}>{i.name}</p>);
}

// 10. No items message
export function Q10_EmptyList() {
  const items = [];
  return items.length === 0 ? <p>No items available</p> : null;
}

// 11. Add item
export function Q11_AddItem() {
  const [list, setList] = useState([]);
  const [text, setText] = useState("");
  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={() => setList([...list, text])}>Add</button>
      {list.map((i, idx) => <p key={idx}>{i}</p>)}
    </div>
  );
}

// 12. Clear input
export function Q12_ClearInput() {
  const [text, setText] = useState("");
  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={() => setText("")}>Clear</button>
    </div>
  );
}

// 13. Remove last item
export function Q13_RemoveLast() {
  const [list, setList] = useState([1, 2, 3]);
  return <button onClick={() => setList(list.slice(0, -1))}>Remove</button>;
}

// 14. Remove specific item
export function Q14_RemoveOne() {
  const [list, setList] = useState(["A", "B"]);
  return list.map((i, idx) => (
    <button key={idx} onClick={() => setList(list.filter(x => x !== i))}>{i}</button>
  ));
}

// 15. Highlight selected
export function Q15_Highlight() {
  const [sel, setSel] = useState(null);
  return ["A", "B"].map((i, idx) => (
    <p key={idx} style={{ background: sel === idx ? "yellow" : "white" }} onClick={() => setSel(idx)}>{i}</p>
  ));
}

// 16. Toggle selection
export function Q16_ToggleSelect() {
  const [sel, setSel] = useState(false);
  return <p onClick={() => setSel(!sel)}>{sel ? "Selected" : "Not Selected"}</p>;
}

// 17. Total count
export function Q17_Count() {
  const items = [1, 2, 3];
  return <p>{items.length}</p>;
}

// 18. Count exceeds 5
export function Q18_CountMsg() {
  const items = [1, 2, 3, 4, 5, 6];
  return items.length > 5 && <p>Exceeds 5</p>;
}

// 19. Disable add if empty
export function Q19_DisableAdd() {
  const [t, setT] = useState("");
  return (
    <div>
      <input value={t} onChange={e => setT(e.target.value)} />
      <button disabled={!t}>Add</button>
    </div>
  );
}

// 20. Square number
export function Q20_Square() {
  const [n, setN] = useState("");
  return (
    <div>
      <input type="number" onChange={e => setN(e.target.value)} />
      <p>{n && n * n}</p>
    </div>
  );
}

// 21. Todo add/delete
export function Q21_Todo() {
  const [t, setT] = useState([]);
  const [v, setV] = useState("");
  return (
    <div>
      <input value={v} onChange={e => setV(e.target.value)} />
      <button onClick={() => { setT([...t, v]); setV(""); }}>Add</button>
      {t.map((i, idx) => <p key={idx}>{i}</p>)}
    </div>
  );
}

// 22. Mark completed
export function Q22_Complete() {
  const [done, setDone] = useState(false);
  return <input type="checkbox" onChange={() => setDone(!done)} />;
}

// 23. Completed count
export function Q23_CompletedCount() {
  const todos = [{ done: true }, { done: false }];
  return <p>{todos.filter(t => t.done).length}</p>;
}

// 24. Filter todos
export function Q24_Filter() {
  const todos = [{ text: "A", done: true }, { text: "B", done: false }];
  return todos.filter(t => t.done).map((t, i) => <p key={i}>{t.text}</p>);
}

// 25–27 Reusable Button
export function Button({ text, onClick }) {
  return <button onClick={onClick}>{text}</button>;
}

// 28–30 Card component
export function Card({ children }) {
  return <div style={{ border: "1px solid black" }}>{children}</div>;
}

// 31. Show/Hide modal
export function Q31_Modal() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(true)}>Open</button>
      {open && <div><p>Modal</p><button onClick={() => setOpen(false)}>Close</button></div>}
    </div>
  );
}

// 33. Dropdown filter
export function Q33_Dropdown() {
  const [v, setV] = useState("");
  return (
    <select onChange={e => setV(e.target.value)}>
      <option>A</option>
      <option>B</option>
    </select>
  );
}

// 34. Show selected
export function Q34_Selected() {
  const [v, setV] = useState("");
  return (
    <div>
      <select onChange={e => setV(e.target.value)}>
        <option>A</option><option>B</option>
      </select>
      <p>{v}</p>
    </div>
  );
}

// 35. Loading
export function Q35_Loading() {
  const [l, setL] = useState(true);
  useEffect(() => { setTimeout(() => setL(false), 2000); }, []);
  return <p>{l ? "Loading..." : "Done"}</p>;
}

// 36. Change title
export function Q36_Title() {
  useEffect(() => { document.title = "React"; }, []);
  return null;
}

// 37. Log on mount
export function Q37_LogMount() {
  useEffect(() => { console.log("Mounted"); }, []);
  return null;
}

// 38. Log on change
export function Q38_LogChange() {
  const [c, setC] = useState(0);
  useEffect(() => { console.log("Changed"); }, [c]);
  return <button onClick={() => setC(c + 1)}>+</button>;
}

// 39. Toggle components
export function Q39_Toggle() {
  const [t, setT] = useState(true);
  return <button onClick={() => setT(!t)}>{t ? "A" : "B"}</button>;
}

// 40. Image gallery
export function Q40_Gallery() {
  const imgs = ["img1", "img2"];
  return imgs.map((i, idx) => <p key={idx}>{i}</p>);
}

// 41. Image preview
export function Q41_Preview() {
  const [url, setUrl] = useState("");
  return <input onChange={e => setUrl(e.target.value)} />;
}

// 42. Tab switcher
export function Q42_Tabs() {
  const [t, setT] = useState(0);
  return <button onClick={() => setT(t + 1)}>Tab {t}</button>;
}

// 43. Highlight active tab
export function Q43_ActiveTab() {
  const [a, setA] = useState(0);
  return <p style={{ fontWeight: a === 0 ? "bold" : "normal" }}>Tab</p>;
}

// 44. Checkbox list
export function Q44_Checkboxes() {
  return ["A", "B"].map((i, idx) => <input key={idx} type="checkbox" />);
}

// 45. Count checked
export function Q45_CheckCount() {
  const [c, setC] = useState(0);
  return <input type="checkbox" onChange={() => setC(c + 1)} />;
}

// 46. Show submit if checked
export function Q46_Submit() {
  const [c, setC] = useState(false);
  return (
    <div>
      <input type="checkbox" onChange={() => setC(!c)} />
      {c && <button>Submit</button>}
    </div>
  );
}

// 47. Store localStorage
export function Q47_Store() {
  localStorage.setItem("data", "hello");
  return null;
}

// 48. Retrieve localStorage
export function Q48_Get() {
  return <p>{localStorage.getItem("data")}</p>;
}

// 49. Clear localStorage
export function Q49_Clear() {
  return <button onClick={() => localStorage.clear()}>Clear</button>;
}

// 50. Combined input + list + filter
export function Q50_Combined() {
  const [list, setList] = useState([]);
  const [t, setT] = useState("");
  return (
    <div>
      <input value={t} onChange={e => setT(e.target.value)} />
      <button onClick={() => { setList([...list, t]); setT(""); }}>Add</button>
      {list.map((i, idx) => <p key={idx}>{i}</p>)}
    </div>
  );
}
