import React, { useState } from "react";

export default function App() {
  const [entries, setEntries] = useState([]);

  const [form, setForm] = useState({
    date: "",
    title: "",
    content: "",
    tasks: "",
    inspiration: "",
  });

  const addEntry = () => {
    if (!form.date || !form.title) {
      alert("请填写日期和标题");
      return;
    }

    setEntries([form, ...entries]);

    setForm({
      date: "",
      title: "",
      content: "",
      tasks: "",
      inspiration: "",
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          fontSize: "40px",
          marginBottom: "20px",
          color: "#1e293b",
        }}
      >
        科研日报网站
      </h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "30px",
        }}
      >
        <h2>新增科研日报</h2>

        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="今日研究主题"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          style={inputStyle}
        />

        <textarea
          placeholder="今天做了什么研究？"
          value={form.content}
          onChange={(e) =>
            setForm({ ...form, content: e.target.value })
          }
          style={textareaStyle}
        />

        <textarea
          placeholder="明日待办任务"
          value={form.tasks}
          onChange={(e) =>
            setForm({ ...form, tasks: e.target.value })
          }
          style={textareaStyle}
        />

        <textarea
          placeholder="科研灵感"
          value={form.inspiration}
          onChange={(e) =>
            setForm({ ...form, inspiration: e.target.value })
          }
          style={textareaStyle}
        />

        <button onClick={addEntry} style={buttonStyle}>
          保存日报
        </button>
      </div>

      <div>
        <h2>科研日志</h2>

        {entries.length === 0 && (
          <p>还没有科研记录</p>
        )}

        {entries.map((entry, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              marginBottom: "20px",
            }}
          >
            <h3>{entry.title}</h3>

            <p>
              <strong>日期：</strong>
              {entry.date}
            </p>

            <p>
              <strong>今日内容：</strong>
              {entry.content}
            </p>

            <p>
              <strong>明日任务：</strong>
              {entry.tasks}
            </p>

            <p>
              <strong>科研灵感：</strong>
              {entry.inspiration}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const textareaStyle = {
  width: "100%",
  height: "100px",
  padding: "12px",
  marginTop: "10px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const buttonStyle = {
  backgroundColor: "#2563eb",
  color: "white",
  padding: "12px 20px",
  border: "none",
  borderRadius: "10px",
  fontSize: "16px",
  cursor: "pointer",
};