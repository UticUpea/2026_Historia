import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import axios from 'axios'
import vueAxios from 'vue-axios'

axios.defaults.baseURL = process.env.VUE_APP_API_V2_ADMIN || 'https://apiadministrador.upea.bo/api/v2'
axios.defaults.headers.common['Accept'] = 'application/json'
axios.defaults.headers.common['Content-Type'] = 'application/json'

const token = process.env.VUE_APP_TOKEN_ADMIN?.trim()
if (token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
}

const app = createApp(App)

app.use(store)
app.use(router)
app.use(vueAxios, axios) 
app.mount('#app')