import { createRouter, createWebHistory } from 'vue-router';
import LessonView from '../views/LessonView.vue';  
import StudentCard from '../views/StudentCard.vue'; 
const routes = [
  { path: '/', component: LessonView },
  { path: '/student/:id', component: StudentCard }
];

const router = createRouter({ history: createWebHistory(), routes });
export default router;
