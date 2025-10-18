import React, { useEffect, useState } from "react";

function TodoForm({ onSubmit, editTask }) {
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    description: "",
    priority: "ปานกลาง",
    status: "รอดำเนินการ",
    due_date: "",
  });

  useEffect(() => {
    if (editTask) {
      setFormData(editTask);
    } else {
      setFormData({
        id: "",
        title: "",
        description: "",
        priority: "ปานกลาง",
        status: "รอดำเนินการ",
        due_date: "",
      });
    }
  }, [editTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      id: "",
      title: "",
      description: "",
      priority: "ปานกลาง",
      status: "รอดำเนินการ",
      due_date: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>{editTask ? "แก้ไขงาน" : "เพิ่มงานใหม่"}</h3>
      <input
        name="title"
        placeholder="ชื่องาน"
        value={formData.title}
        onChange={handleChange}
        required
        style={{ display: "block", margin: "5px 0", width: "100%" }}
      />
      <textarea
        name="description"
        placeholder="รายละเอียด"
        value={formData.description}
        onChange={handleChange}
        style={{ display: "block", margin: "5px 0", width: "100%" }}
      />
      <label>ความสำคัญ: </label>
      <select name="priority" value={formData.priority} onChange={handleChange}>
        <option>ต่ำ</option>
        <option>ปานกลาง</option>
        <option>สูง</option>
      </select>

      <label> สถานะ: </label>
      <select name="status" value={formData.status} onChange={handleChange}>
        <option>รอดำเนินการ</option>
        <option>กำลังดำเนินการ</option>
        <option>เสร็จสิ้น</option>
      </select>

      <label> กำหนดส่ง: </label>
      <input
        type="date"
        name="due_date"
        value={formData.due_date}
        onChange={handleChange}
      />

      <button type="submit" style={{ marginTop: "10px" }}>
        {editTask ? "อัปเดต" : "เพิ่มงาน"}
      </button>
    </form>
  );
}

export default TodoForm;