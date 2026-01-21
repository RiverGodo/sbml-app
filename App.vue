<script>
	import Vue from "vue";
	import {
		request
	} from "@/static/js/request";
	import config from '@/static/js/config.js'
	import io from 'js_sdk/huzhen555-uniappsocketio/uniapp.socket.io';
	import {
		debounce
	} from "./static/js/util";
	let __timerId = 0;
	export default {
		data() {
			return {
				interval: '',
				socket: '', // Socket.IO连接实例
			}
		},
		onLaunch(options) {
			// #ifdef APP-PLUS
			plus.screen.lockOrientation("portrait-primary")
			// #endif
			// #ifdef H5
			if (location.hash === '#/pages/download/app') {
				// 为了兼容绳子说明书下载码
				uni.reLaunch({
					url: '/pages/download/app'
				})
				return;
			}
			// #endif
			// #ifdef APP-PLUS
			let isAgree = plus.runtime.isAgreePrivacy();
			this.init(options)
			// #endif
			// #ifndef APP-PLUS
			this.init(options)
			// #endif
		},
		watch: {
			'$store.state.connectSuccess': {
				immediate: true,
				deep: true,
				handler(e) {
					if (e) {
						this.connectToSocket()
					}
				}
			},
		},
		methods: {
			async init(options) {
				let that = this;
				let path = options.path;
				let query = options.query;
				console.log('onLaunchOptions:' + JSON.stringify(options.query));
				// 用户同意隐私政策，可以调用限制API
				// plus.device.getInfo();
				uni.getSystemInfo({
					success: (e) => {
						this.initSize(e);
					},
				});
				await this.initLogin(path, query);
				// 初始化蓝牙
				// #ifndef H5

				// 保持屏幕常亮
				uni.setKeepScreenOn({
					keepScreenOn: true,
				});
				//  #endif
				//#ifdef APP-PLUS
				if (process.env.NODE_ENV === "production") {
					uni.reLaunch({
						url: "/pages/advertisement/advertisement", //开屏页面
						success() {
							plus.navigator.closeSplashscreen();
							if (plus.runtime.appid !== "HBuilder") {
								// 真机运行不需要检查更新，真机运行时appid固定为'HBuilder'，这是调试基座的appid
								that.getUpApk();
							}
						},
					});
				}
				//#endif
			},
			// 更新APP
			getUpApk() {
				// 获取本地应用资源版本号
				plus.runtime.getProperty(plus.runtime.appid, (inf) => {
					// console.log(Vue.prototype.systemInfo.platform);
					//获取服务器的版本号
					this.$get("/version/check", {
						platform: Vue.prototype.systemInfo.platform,
						version: inf.version,
					}).then((res) => {
						//判断后台返回版本号是否大于当前应用版本号 && 是否发行 （上架应用市场时一定不能弹出更新提示）
						console.log(res.data.v, inf.version);
						if (res.data.v > inf.version) {
							//如果是wgt升级，并且是静默更新 （注意！！！ 如果是手动检查新版本，就不用判断静默更新，请直接跳转更新页，不然点击检查新版本后会没反应）

							let desc = {
								describe: res.data.content,
								edition_url: this.$cdn + "/app/android/shbml.apk",
								edition_force: res.data.editionForce ? 1 : 0,
								package_type: 0,
								edition_issue: 1,
								edition_number: res.data.version,
								edition_name: res.data.v,
								edition_silence: 0,
							};
							console.log(desc);
							//跳转更新页面 （注意！！！如果pages.json第一页的代码里有一打开就跳转其他页面的操作，下面这行代码最好写在setTimeout里面设置延时3到5秒再执行）
							setTimeout(() => {
								uni.navigateTo({
									url: "/uni_modules/rt-uni-update/components/rt-uni-update/rt-uni-update?obj=" +
										JSON.stringify(desc),
								});
							}, 9000);
						}
					});
				});
			},
			loginVisit(url) {
				let arr = ['download/app', 'auth/login', 'user/agreement/service', 'tabbarSbml'];
				for (const element of arr) {
					if (url.indexOf(element) !== -1) {
						return true;
					}
				}
				return false;
			},
			//登录状态
			async initLogin(path, query) {
				const token = uni.getStorageSync("token");
				if (token) {
					this.$store.commit("setToken", token);
					const res = await request("/user/session");
					if (res.data.isLogin) {
						//如果真的登陆了
						const userInfo = res.data;
						this.$store.commit("setStateAttr", {
							key: "userInfo",
							val: userInfo,
						});
					} else {
						//云端没登录
						await this.loginJump(path, query);
					}
				} else {
					//本地端和云端都没登陆
					await this.loginJump(path, query);
				}
			},
			async loginJump(path, query) {
				if (this.loginVisit(path)) {
					return;
				}
				if (path === "pages/wx/wx") {
					await uni.reLaunch({
						url: "/pages/auth/login?type=wx",
					});
				} else if (path === "pages/wx/receipt/receipt") {
					if (query.area && query.school) {
						await uni.reLaunch({
							url: "/pages/auth/login?type=receipt&area=" + query.area + '&school=' + query
								.school + '&schoolId=' + query.schoolId,
						});
					} else {
						await uni.reLaunch({
							url: "/pages/auth/login?type=receipt",
						});
					}
				} else {
					if (query.area && query.school) {
						await uni.reLaunch({
							url: "/pages/auth/login?area=" + query.area + '&school=' + query.school,
						});
					} else {
						await uni.reLaunch({
							url: "/pages/auth/login",
						});
					}
				}
			},
			/**
			 * 存储设备信息 参考colorUI
			 * @param {Object}
			 */
			initSize(e) {
				const systemInfo = e;
				let navigationBarHeight;
				let custom = {};
				// #ifndef MP
				custom = {
					height: 36,
					width: 88,
				};
				navigationBarHeight = 44;
				// #endif
				// #ifdef MP-WEIXIN
				custom = wx.getMenuButtonBoundingClientRect();
				navigationBarHeight = custom.bottom + custom.top - e.statusBarHeight * 2;
				// #endif
				systemInfo.custom = custom;
				systemInfo.navigationBarHeight = navigationBarHeight;
				Vue.prototype.systemInfo = systemInfo;
			},
			//打开全局定时器
			openTimer() {
				this.closeTimer();
				__timerId = setInterval(() => {
					this.$store.commit("setStateAttr", {
						key: "timerIdent",
						val: !this.$store.state.timerIdent,
					});

					//网络波动需要上传数据
					this.netWork();
				}, 1000);
			},
			//关闭定时器
			closeTimer() {
				if (__timerId != 0) {
					clearInterval(__timerId);
					__timerId = 0;
				}
			},
			connectToSocket() {
				if (!this.socket && this.$store.state.device.deviceId) {
					// 创建Socket.IO连接实例
					let socket = this.socket;
					socket = io('ws://192.168.0.177:9555/rope?d=' + this.$store.state.device.uuid);
					console.log(this.socket, this.$store.state.device.uuid);
					// 监听连接成功事件
					socket.on('connect', () => {
						console.log('connect');
					});
					// 监听断开连接事件
					socket.on('disconnect', () => {
						console.log('disconnect');
					});
					socket.on('unlock-rope', async (data) => {
						console.log('unlock-rope', data);
						if (data === this.$store.state.device.uuid) {
							await uni.removeStorageSync("device_success");
							await uni.closeBLEConnection({
								deviceId: this.$store.state.device.deviceId
							})
							await request("/rope-connect/disconnect", {
								uuid: this.$store.state.device.uuid
							}, 'POST')
							await uni.closeBluetoothAdapter()
							await uni.openBluetoothAdapter()
						}
					});
				}
			},
			disconnectFromSocket() {
				// 断开Socket.IO连接
				this.socket && this.socket.disconnect();
			},
			netWork() {
				var that = this
				uni.getNetworkType({
					success: function(res) {
						// console.log(res.networkType); //网络类型 wifi、2g、3g、4g、ethernet、unknown、none
						if (res.networkType === "none") {
							console.log("当前无网络");
						} else {
							setTimeout(() => {
								that.upLoadData()
							}, 1000)
						}
					}
				})
			},
			async upLoadData() {
				// console.log("当前有网络");
				let upDataBatch = uni.getStorageSync("upDataBatch")
				// console.log(upDataBatch);
				if (upDataBatch && JSON.parse(upDataBatch).length) {
					for (let i = 0; i < JSON.parse(upDataBatch).length; i++) {
						let element = JSON.parse(upDataBatch)[i]
						await this.$post('/rope-device/upDataBatch', element);
					}
					await uni.removeStorageSync('upDataBatch')
				}
			}
		},
		onShow() {
			clearInterval(this.interval)
			this.$store.commit('setAppState', true);
			this.$store.commit("openBluetoothAdapter");
			uni.onBLEConnectionStateChange(res => {
				console.log(res, 'dasdasdsadasdas');
				// 该方法回调中可以用于处理连接意外断开等异常情况
				if (!res.connected) {
					// 断开有可能发送多次结束，防抖
					this.$util.debounce(async () => {
						this.$store.commit('setDevice', {});
						this.$store.commit('setRoupeActCode', '');
						this.$store.commit('setConnectSuccess', false);
						this.$store.dispatch('stopBluetoothDevicesDiscovery')
					}, 500)
				}
			});
			this.openTimer();
			this.connectToSocket();
		},
		onHide() {
			this.$store.commit('setDevice', {});
			this.$store.commit('setDevicesList', []);
			this.$store.commit('setRoupeActCode', '');
			this.$store.commit('setConnectSuccess', false);
			this.$store.commit('setAppState', false);
			this.$store.dispatch('stopBluetoothDevicesDiscovery');
			uni.removeStorageSync("device_msg");
			request("/rope-connect/disconnect", {
				uuid: this.$store.state.device.uuid
			}, 'POST')
			this.interval = setInterval(() => {
				uni.closeBluetoothAdapter()
			}, 500)
			this.disconnectFromSocket();
			this.closeTimer();
		},
	};
</script>

<style lang="scss">
	/*每个页面公共css */
	/deep/ .mescroll-empty {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	@import url("static/css/common.css");
	@import url("static/css/icon.css");
</style>