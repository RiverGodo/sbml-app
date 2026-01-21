import store from './store'
import {msg} from './util.js'
import config from './config.js'

function stop(that){
	if(that && that.isLoading){
		that.isLoading = false;
	}
	if(that && that.loading){
		that.loading = false;
	}
	if(that && that.pendingArr){
		that.pendingArr = false;
	}
	that && that.$refs.confirmBtn && that.$refs.confirmBtn.stop();
}

export const request = (url, data = {}, method = 'GET', ext = {}, that, failedCallback) => {
	return new Promise((resolve, reject) => {
		if(that && (method === 'POST' || ext.showLoading)){
			if(that.isLoading) return;
			that.isLoading = true;
			if(that.pendingArr) return;
			that.pendingArr = true;
			if(that.loading) return;
			that.loading = true;
		}
		let header = method === 'GET'? {}: {
			'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
		}
		header['token'] = store.state.token;
		let prefix = config.prefix;
		uni.request({
			url: prefix + url,
			data,
			method,
			header,
			success: (res) => {
				stop(that);
				let result = res.data;
				if(res.statusCode !== 200){
					stop(that);
					if(res.statusCode === 403){
						that.navTo('/pages/safe/waf');
						return;
					}else{
						msg("服务器打盹了");
						return;
					}
				}
				const code = result.code;
				if (code === 403) {
					msg(result.msg);
					if (url !== '/auth/login') {
						store.commit('logout');
					}
					uni.switchTab({url: '/pages/tabbarSbml/home'})
					return;
				}
				if (code === 401) {
					console.log(url,2222222222222222222);
					if(ext.notCheckAuthInvalid){
						resolve(result); //session接口不需要返回登录超时信息
					}else{
						msg('登录信息已过期，请重新登录');
						// console.log(data.logint);
						if(data.logint === 'receipt') {
							if(data.area && data.school){
								uni.navigateTo({url: "/pages/auth/login?type=" + data.logint + '&area=' + data.area + '&school=' + data.school + '&schoolId=' + data.schoolId});
							}else{
								uni.navigateTo({url: "/pages/auth/login?type=" + data.logint });
							}
						}else if(data.logint === 'upload'){
							if(data.area && data.school){
								uni.navigateTo({url: "/pages/auth/login?type=" + data.logint + '&area=' + data.area + '&school=' + data.school});
							}else{
								uni.navigateTo({url: "/pages/auth/login?type=" + data.logint });
							}
						}else{
							uni.navigateTo({url: "/pages/auth/login"});
						}
						store.commit('logout');
					}
					return;
				}
				if (code === 403) {
					msg(result.msg);
					if (url !== '/user/login') {
						store.commit('logout');
						setTimeout(() => {
							uni.switchTab({
								url: '/pages/tabbarSbml/home'
							})
						}, 1000);
					}
					return;
				}
				if(code === -1){
					if(ext.notToast){
						resolve(result); //为了某些需要展示错误信息的页面（而不是吐司弹窗），如商品详情页。
					}else{
						msg(result.msg);
					}
					return;
				}
				resolve(result);
			},
			fail: (error, d) => {
				msg("网络开小差了");
				if(url === '/rope-device/upDataBatch'){
					stop(that);
					let datas = []
					if(uni.getStorageSync("upDataBatch")){
						datas = JSON.parse(uni.getStorageSync("upDataBatch"))
					}
					datas.push(data)
					uni.setStorageSync("upDataBatch",JSON.stringify([... new Set(datas)]))
					resolve({
						code:9999
					});
				}else{
					console.log("error fetch", JSON.stringify(error), d, url);
					stop(that);
					failedCallback && failedCallback();	
				}
			}
		})
	}).catch(err=>{stop(that); msg("异常错误～");console.log(err);})
}
