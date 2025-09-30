import { createApp } from "vue";
import "./style.css";
import "element-plus/dist/index.css";
import 'element-plus/theme-chalk/dark/css-vars.css'
import App from "./App.vue";
import router from "./routes/index";
import ElementPlus from "element-plus";

// const app = createApp(App);
// app.use(router);
// app.mount("#app");
createApp(App).use(router).use(ElementPlus).mount("#app");
