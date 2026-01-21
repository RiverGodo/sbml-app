import Vue from 'vue'
import App from './App'
import store from './static/js/store'
import {
	msg,
	getQueryString,
	isLogin,
	debounce,
	throttle,
	prePage,
	date,
	isEmpty,
	checkStr,
	formateCode
} from '@/static/js/util'

import filter from './static/js/filter'
import mixin from './static/js/mixin'

// import live2d from 'ttzxh-vue-live2d'
// import live2dcss from './node_modules/ttzxh-vue-live2d/dist/ttzxh-vue-live2d.css'

// #ifdef H5
import vconsole from 'vconsole' // 引入vconsole
if(process.env.NODE_ENV !== 'production'){
    Vue.prototype.$vconsole = new vconsole() // 使用vconsole
}
// #endif

// Vue.use(live2d)
Vue.mixin(mixin)

Vue.prototype.$store = store
Vue.prototype.$util = {
	msg,
	getQueryString,
	isLogin,
	debounce,
	throttle,
	prePage,
	date,
	isEmpty,
	checkStr,
	formateCode
}
Vue.prototype.$cdn = "https://sbml-img.51uhj.com";
Vue.prototype.$urlHead = "https://mobile.shbml.cn";
Vue.config.productionTip = false

App.mpType = 'app'

const app = new Vue({
	...App
})
app.$mount()