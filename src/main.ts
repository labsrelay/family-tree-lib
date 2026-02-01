import { createApp } from 'vue';
import UUID from "vue3-uuid";
import { createTerminal } from 'vue-web-terminal'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import VueHighlightJS from 'vue3-highlightjs'
import vue3TreeOrg from 'vue3-tree-org';
import "vue3-tree-org/lib/vue3-tree-org.css";
// import 'highlight.js/styles/solarized-light.css'
import './style.css'
import App from './App.vue'


const app = createApp(App);
app.use(UUID)
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
});
app.use(VueHighlightJS);
app.use(createTerminal())
app.use(vue3TreeOrg)
// createApp(App)
// 
app.mount('#app')
