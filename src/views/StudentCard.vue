<template>
  <div class="card">
    <h1>{{ student?.name }}</h1>
    <p>Оценка: {{ student?.grade }}</p>
    <p>Комментарий: {{ student?.comment || "Комментарий отсутствует" }}</p>
    <router-link to="/">Назад</router-link>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { useStudentStore } from "../store/store.js";
import { computed } from "vue";

const route = useRoute();
const store = useStudentStore();
const student = computed(() => store.students.find((s) => s.id == route.params.id));
</script>
<style>
.card{
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  padding: 20px;
  background: white;
  border-radius: 10px;
  text-align: center;
}

</style>