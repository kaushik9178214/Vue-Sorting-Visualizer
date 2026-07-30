import { createApp } from "vue";
import "mdb-vue-ui-kit/css/mdb.min.css";
import App from "./App.vue";
import { createPinia } from "pinia";
const pinia = createPinia();
const app = createApp(App);
app.use(pinia);
app.mount("#app");
