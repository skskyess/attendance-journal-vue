import { defineStore } from "pinia";
import { ref } from "vue";

export const useStudentStore = defineStore("studentStore", () => {
  const students = ref([
    { id: 1, name: "Ихласова Жания", attendance: [], grade: null, comment: "" },
    { id: 2, name: "Байманова Милана", attendance: [], grade: null, comment: "" },
    { id: 3, name: "Тестов Тест", attendance: [], grade: null, comment: "" },
  ]);

  const lessonTopic = ref("");
  const lessonDate = ref("");

  const setLessonDetails = (topic, date) => {
    lessonTopic.value = topic;
    lessonDate.value = date;
  };

  const setAttendance = (id, status) => {
    const student = students.value.find((s) => s.id === id);
    if (student) student.attendance = [status];
  };

  const setGrade = (id, grade) => {
    const student = students.value.find((s) => s.id === id);
    if (student) student.grade = grade;
  };

  const setComment = (id, comment) => {
    const student = students.value.find((s) => s.id === id);
    if (student) student.comment = comment;
  };

  return {
    students,
    lessonTopic,
    lessonDate,
    setLessonDetails,
    setAttendance,
    setGrade,
    setComment,
  };
});
