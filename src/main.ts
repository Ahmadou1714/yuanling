import { createPinia } from "pinia";
import { createApp } from "vue";
import App from "./App.vue";
import "./assets/main.css";
import { clickOutside } from "./directives/clickOutside";
import router from "./router";

const app = createApp(App);

app.use(createPinia());
app.use(router);

// Enregistrer la directive v-click-outside
app.directive("click-outside", clickOutside);

app.mount("#app");
