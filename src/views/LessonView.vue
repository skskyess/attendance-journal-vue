<template>
  <div class="main">
    <div class="lesson-info">
      <p>Специализация: Vue.js</p>
      <p>Группа: JSE-241</p>
      <div class="lesson-edit">
        <span>Тема урока: {{ lessonTopic || "Не указана" }}</span>
        <span>Дата: {{ lessonDate || "Не указана" }}</span>
        <button @click="editLesson">✏️</button>
      </div>
    </div>

    <table>
      <tr>
        <th>№</th>
        <th>Студент</th>
        <th>Присутствие</th>
        <th>Оценка</th>
        <th>Комментарий к студенту</th>
      </tr>

      <tr v-for="(student, index) in students" :key="student.id">
        <td>{{ index + 1 }}</td>
        <td>
          <router-link :to="`/student/${student.id}`">{{ student.name }}</router-link>
        </td>

        <td>
          <input
            class="attendance-checkbox"
            type="checkbox"
            :checked="Boolean(student.attendance)"
            @change="(e) => onAttendanceChange(student.id, e.target.checked)"
            :aria-label="`Присутствие ${student.name}`"
          />
        </td>

        <td>
          <select
            v-model="student.grade"
            @change="() => updateGrade(student.id, student.grade)"
            :disabled="!lessonTopic || !lessonDate"
          >
            <option v-for="n in 5" :key="n" :value="n">{{ n }}</option>
          </select>
        </td>

        <td>
          <input
            type="text"
            v-model="student.comment"
            @input="() => updateComment(student.id, student.comment)"
          />
        </td>
      </tr>
    </table>

    <div v-if="isEditing" class="modal">
      <div class="modal-content">
        <label>Тема урока: <input type="text" v-model="lessonTopic" /></label>
        <label>Дата: <input type="date" v-model="lessonDate" /></label>
        <button @click="saveLesson">Сохранить</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useStudentStore } from "../store/store.js";
import { storeToRefs } from "pinia";

const store = useStudentStore();
const { students, lessonTopic, lessonDate } = storeToRefs(store);

const isEditing = ref(false);

const editLesson = () => {
  isEditing.value = true;
};

const saveLesson = () => {
  isEditing.value = false;
  if (typeof store.setLessonDetails === "function") {
    store.setLessonDetails(lessonTopic.value, lessonDate.value);
  } else {
    console.warn("store.setLessonDetails not found");
  }
};

const onAttendanceChange = (id, checked) => {
  if (typeof store.setAttendance === "function") {
    store.setAttendance(id, checked);
  } else {
    const s = students.value.find((st) => st.id === id);
    if (s) s.attendance = checked;
  }
};

const updateGrade = (id, grade) => {
  if (typeof store.setGrade === "function") {
    store.setGrade(id, grade);
  } else {
    const s = students.value.find((st) => st.id === id);
    if (s) s.grade = grade;
  }
};

const updateComment = (id, comment) => {
  if (typeof store.setComment === "function") {
    store.setComment(id, comment);
  } else {
    const s = students.value.find((st) => st.id === id);
    if (s) s.comment = comment;
  }
};
</script>

<style>
body {
  background-color: rgb(254, 233, 236);
}

.main {
  margin: 50px;
}

.lesson-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.lesson-edit {
  display: flex;
  align-items: center;
}

.lesson-edit button {
  margin-left: 10px;
  background: none;
  border: none;
  cursor: pointer;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

th,
td {
  border: 1px solid black;
  padding: 10px;
  text-align: center;
}

input[type="text"] {
  width: 100%;
}

.attendance-checkbox {
  display: inline-block !important;
  opacity: 1 !important;
  width: 18px !important;
  height: 18px !important;
  margin: 0 !important;
  vertical-align: middle;
  cursor: pointer;
  -webkit-appearance: checkbox;
  appearance: checkbox;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 10px;
}
</style>
