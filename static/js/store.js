import Vue from "vue";
import Vuex from "vuex";
import common from "@/static/js/common.js";
import {
	request
} from "@/static/js/request";
import {
	formateCode,
	formateCode16,
	debounce
} from '@/static/js/util';

import sxsBalance from "@/static/js/sxsBalance6";

// 引入封装的蓝牙模块
import Bluetooth from "@/static/js/bluetooth.js";
// 初始化蓝牙模块
var bluetooth = new Bluetooth();

Vue.use(Vuex);

const store = new Vuex.Store({
	state: {
		openExamine: false, //是否开启审核状态
		token: "",
		userInfo: {},
		timerIdent: false, //全局1s定时器，只在全局开启一个，所有需要定时执行的任务监听该值即可，无需额外开启
		cartCount: 0, //购物车数量
		orderCount: {}, //订单数量
		couponCount: 0, //可用优惠券数量
		isOpenBle: false,
		bledd: false,
		devicesList: [],
		autoList: [],
		device: {},
		eigenvalue: "",
		roupeActCode: "",
		cloudActCode: "",
		roupeStateValue: "",
		autoRoupeStateValue: "",
		eigenState: 0,
		connectSuccess: false,
		appState: true
	},
	getters: {
		hasLogin(state) {
			return !!state.token;
		},
	},
	mutations: {
		setIsOpenBle(state, code) {
			state.isOpenBle = code;
		},
		setEigenvalue(state, eigenvalue) {
			state.eigenvalue = eigenvalue;
		},
		setBledd(state, bledd) {
			state.bledd = bledd;
		},
		setDevice(state, device) {
			state.device = device;
		},
		setUuid(state, uuid) {
			state.device.uuid = uuid;
		},
		setRoupeActCode(state, code) {
			state.roupeActCode = code;
		},
		setEigenState(state) {
			state.eigenState += 1;
		},
		setCloudActCode(state, code) {
			state.cloudActCode = code;
		},
		setRoupeStateValue(state, code) {
			state.roupeStateValue = code;
		},
		setAutoRoupeStateValue(state, code) {
			state.autoRoupeStateValue = code;
		},
		setConnectSuccess(state, code) {
			state.connectSuccess = code;
		},
		setAppState(state, code) {
			state.appState = code;
		},
		/**
		 * 设置devicesList
		 * @param {Object} state
		 * @param {Array} devicesList
		 */
		setDevicesList(state, devicesList) {
			state.devicesList = devicesList;
		},
		setAutoList(state, autoList) {
			state.autoList = autoList;
		},
		//更新state数据
		setStateAttr(state, param) {
			if (param instanceof Array) {
				for (let item of param) {
					state[item.key] = item.val;
				}
			} else {
				state[param.key] = param.val;
			}
		},
		//更新token
		setToken(state, token) {
			state.token = token;
			uni.setStorageSync("token", token);
		},
		//退出登录
		logout(state) {
			state.token = "";
			uni.removeStorageSync("token");
			state.userInfo = {};
			// state.device = {};
			// state.devicesList = [];
			// uni.removeStorageSync("device_msg");
			// uni.removeStorageSync("device_success");
			// store.commit('setRoupeActCode', '');
			// store.commit('setConnectSuccess', false);
			// store.dispatch('stopBluetoothDevicesDiscovery');
			// uni.closeBluetoothAdapter();
		},
		/**
		 * 初始化蓝牙
		 */
		async openBluetoothAdapter(state) {
			try {
				var isOpenBle = await bluetooth.openBluetoothAdapter();
				state.isOpenBle = true;
				// common.showToast('蓝牙初始化成功',state.isOpenBle);
			} catch (err) {
				console.log('openBluetoothAdapter err:' + err);
				store.commit('setDevice', {});
				store.commit('setRoupeActCode', '');
				store.commit('setConnectSuccess', false);
				state.isOpenBle = false;
				if (err.errCode) {
					// common.showToast(bluetooth.bleerrcode(err.errCode));
				} else if (err.errMsg) {
					// common.showToast(err.errMsg);
				} else {
					common.showToast("蓝牙初始化失败");
				}
			}
		},
	},
	actions: {
		//更新用户信息
		async getUserInfo({
			state,
			commit
		}) {
			const res = await request("/user/session");
			console.log("userinfo", res);
			if (res.data.isLogin) {
				const userInfo = res.data;
				commit("setStateAttr", {
					key: "userInfo",
					val: userInfo,
				});
			}
		},
		//更新购物车数量
		async getCartCount({
			state,
			commit
		}) {
			let count = 0;
			if (state.token) {
				try {
					const res = await request("/cart/count");
					count = res.data || 0;
				} catch (err) {
					console.error("更新购物车数量 => ", err);
				}
			}
			commit("setStateAttr", {
				key: "cartCount",
				val: count,
			});
		},
		//更新用户订单数量
		async getOrderCount({
			state,
			commit
		}) {
			let data = {
				c0: 0,
				c1: 0,
				c2: 0,
				c3: 0,
			};
			if (state.token) {
				try {
					const res = await request("/order/getOrderCount");
					data = res.data;
				} catch (err) {
					console.error("更新用户订单数量 => ", err);
				}
			}
			commit("setStateAttr", {
				key: "orderCount",
				val: data,
			});
		},
		/**
		 * 开启蓝牙搜索
		 */
		startBluetoothDevicesDiscovery({
			commit,
			dispatch,
			state
		}) {
			return new Promise(async (resolve, reject) => {
				try {
					if (!state.isOpenBle) {
						await commit("openBluetoothAdapter");
					}
					await bluetooth.startBluetoothDevicesDiscovery();
					commit("setBledd", true);
					dispatch("onBluetoothDeviceFound");
					// commit('setDevicesList', []);
					resolve(true);
				} catch (err) {
					commit("setBledd", false);
					if (err.errCode) {
						common.showToast(bluetooth.bleerrcode(err.errCode));
					} else if (err.errMsg) {
						common.showToast(err.errMsg);
					}
					reject(err);
				}
			});
		},
		/**
		 * 关闭搜索 ios中异步调用此方法没有返回值，需要同步
		 */
		stopBluetoothDevicesDiscovery({
			commit,
			state
		}) {
			return new Promise(async (resolve, reject) => {
				try {
					await bluetooth.stopBluetoothDevicesDiscovery();
					commit("setBledd", false);
					resolve(true);
				} catch (err) {
					commit("setBledd", false);
					if (err.errCode) {
						common.showToast(bluetooth.bleerrcode(err.errCode));
					} else if (err.errMsg) {
						common.showToast(err.errMsg);
					}
					reject(err);
				}
			});
		},
		/**
		 * 监听寻找到新设备的事件
		 */
		onBluetoothDeviceFound({
			commit,
			state
		}) {
			var devicesList = state.devicesList;
			var autoList = state.autoList
			uni.onBluetoothDeviceFound((res) => {
				//不重复，有名称，就添加到devicesList中
				function getUniqueId(bf) {
					if (bf.byteLength === 24) {
						var buffer = bf.slice(3, 9);
					} else {
						var buffer = bf.slice(0, 6);
					}
					// var buffer = bf
					let mac = Array.prototype.map.call(new Uint8Array(buffer), x => ('00' + x.toString(
						16)).slice(-2)).join(
						':');
					return mac.toUpperCase()
				}

				function btnUniqueId(bf) {
					var buffer = bf
					let mac = Array.prototype.map.call(new Uint8Array(buffer), x => ('00' + x.toString(
						16)).slice(-2)).join(
						':');
					return mac.toUpperCase()
				}
				// if (
				// 	((res.devices[0].name === "Je Joue" ||
				// 		res.devices[0].name == "神比孖良" ||
				// 		res.devices[0].name === "BEIOO SPORT")) && !devicesList.some((item) => {
				// 		return item.deviceId === res.devices[0].deviceId;
				// 	})
				// ) {
				// 	devicesList.push(res.devices[0]);
				// 	commit("setDevicesList", devicesList);
				// }
				// 短按设备展示，现在硬件暂无短按功能
				if (
					((res.devices[0].name === "Je Joue" ||
						res.devices[0].name == "神比孖良" ||
						res.devices[0].name === "BEIOO SPORT") && btnUniqueId(res.devices[0]
						.advertisData).split(':')[11] == 99) && !devicesList.some((item) => {
						return item.deviceId === res.devices[0].deviceId || getUniqueId(item
							.advertisData) === getUniqueId(res.devices[0]
							.advertisData);
					})
				) {
					devicesList.push(res.devices[0]);
					commit("setDevicesList", devicesList);
				}
				if (
					((res.devices[0].name === "Je Joue" ||
						res.devices[0].name == "神比孖良" ||
						res.devices[0].name === "BEIOO SPORT")) && !autoList.some((item) => {
						return item.deviceId === res.devices[0].deviceId;
					})
				) {
					res.devices[0].buffer = getUniqueId(res.devices[0].advertisData)
					let bufferIndex = -1
					autoList.forEach((element, index) => {
						if (element.buffer === res.devices[0].buffer) {
							bufferIndex = index
						}
					})
					if (bufferIndex !== -1) {
						autoList.splice(bufferIndex, 1)
					}
					autoList.push(res.devices[0]);
					commit("setAutoList", autoList);
				}
			});
		},
		/**
		 * 连接低功耗蓝牙设备
		 * @param {Object} item 设备信息
		 */
		createBLEConnection(ten, item) {
			return new Promise(async (resolve, reject) => {
				try {
					await bluetooth.createBLEConnection(item.deviceId);
					if (store.state.appState) {
						common.showToast(`${item.name}连接成功`);
						resolve(true);
					} else {
						await bluetooth.closeBLEConnection(item.deviceId);
						await uni.closeBluetoothAdapter();
						reject("APP隐藏断开连接");
					}
				} catch (err) {
					console.log('createBLEConnection失败：' + JSON.stringify(err));
					reject(err);
				}
			});
		},
		/**
		 * 检测匹配设备服务
		 * @param {String} deviceId 蓝牙设备 id
		 * @param {String} serviceId
		 * @param {String} characteristicId
		 */
		checkDeviceService({
			dispatch
		}, {
			deviceId,
			serviceId,
			characteristicId
		}) {
			return new Promise(async (resolve, reject) => {
				try {
					await bluetooth.getBLEDeviceServices(deviceId, serviceId);
					await bluetooth.getBLEDeviceCharacteristics(
						deviceId,
						serviceId,
						characteristicId
					);
					resolve(true);
				} catch (err) {
					if (err.errCode) {
						common.showToast(bluetooth.bleerrcode(err.errCode));
					} else if (err.errMsg) {
						common.showToast(err.errMsg);
					}
					dispatch("closeBLEConnection", deviceId);
					reject(err);
				}
			});
		},
		/**
		 * 启用设备的notify服务
		 * @param {String} deviceId 蓝牙设备 id
		 * @param {String} serviceId
		 * @param {String} characteristicId
		 */
		openNotify({
			dispatch
		}, {
			deviceId,
			serviceId,
			characteristicId
		}) {
			return new Promise(async (resolve, reject) => {
				try {
					await bluetooth.notifyBLECharacteristicValueChange(
						deviceId,
						serviceId,
						characteristicId
					);
					resolve(true);
				} catch (err) {
					if (err.errCode) {
						common.showToast(bluetooth.bleerrcode(err.errCode));
					} else if (err.errMsg) {
						common.showToast(err.errMsg);
					}
					dispatch("closeBLEConnection", deviceId);
					reject(err);
				}
			});
		},
		/**
		 * 断开蓝牙
		 * @param {String} deviceId 蓝牙设备 id
		 */
		async closeBLEConnection(ten, deviceId) {
			return new Promise(async (resolve, reject) => {
				try {
					await bluetooth.closeBLEConnection(deviceId);
					resolve(true);
				} catch (err) {
					console.log('closeBLEConnection', err);
					if (err.errCode) {
						common.showToast(
							`${item.name}连接失败：` + bluetooth.bleerrcode(err.errCode)
						);
					} else if (err.errMsg) {
						common.showToast(`${item.name}连接失败：` + err.errMsg);
					} else {
						common.showToast(`${item.name}连接失败：`);
					}
					reject(err);
				}
			});
		},
		/**
		 * 写入蓝牙设备
		 * @param {Object} item 设备信息
		 */
		writeBLECharacteristicValue(ten, item) {
			return new Promise(async (resolve, reject) => {
				try {
					let serviceId = "";
					let characteristicId = "";
					let buffers = fomateBuffer(item.buffer);
					if (store.state.device.advertisDataLength === 24) {
						serviceId = sxsBalance.sxsBalance24.writeServiceId;
						characteristicId = sxsBalance.sxsBalance24.writeCharacteristicId;
					} else {
						serviceId = sxsBalance.sxsBalance6.writeServiceId;
						characteristicId = sxsBalance.sxsBalance6.writeCharacteristicId;
					}

					function fomateBuffer(message) {
						let bufferList = message.split(",");
						// 向蓝牙设备发送一个0x00的16进制数据
						const buffer = new ArrayBuffer(bufferList.length + 1);
						const dataView = new DataView(buffer);
						let CS = 0;
						for (var i = 0; i < bufferList.length; i++) {
							dataView.setUint8(i, bufferList[i]);
							CS += Number(bufferList[i]);
						}
						dataView.setUint8(bufferList.length, CS ^ 0xff);
						return buffer;
					}
					await bluetooth.writeBLECharacteristicValue(
						store.state.device.deviceId,
						serviceId,
						characteristicId,
						buffers
					);
					console.log('写入成功：' + item.buffer);
					resolve(true);
				} catch (err) {
					if (err.errCode) {
						common.showToast(
							`${item.name}发送失败：` + bluetooth.bleerrcode(err.errCode)
						);
					} else if (err.errMsg) {
						common.showToast(`${item.name}发送失败：` + err.errMsg);
					} else {
						common.showToast(`${item.name}发送失败：`);
					}
					reject(err);
				}
			});
		},
		/**
		 * 连接蓝牙设备总方法
		 * @param {Object} item 设备信息
		 */
		connect({
			dispatch,
			commit,
			state
		}, deviceSuccess) {
			return new Promise(async (resolve, reject) => {
				try {
					if (state.device.deviceId) {
						dispatch('stopBluetoothDevicesDiscovery')
						commit('setDevice', {});
						commit('setDevicesList', []);
						uni.removeStorageSync("device_msg");
						uni.removeStorageSync("device_success");
						uni.closeBLEConnection({
							deviceId: state.device.deviceId
						})
						uni.closeBluetoothAdapter({
							success(res) {
								console.log(res)
							}
						})
						uni.openBluetoothAdapter({
							success(res) {
								console.log(res)
							}
						})
					}
					await dispatch("createBLEConnection", deviceSuccess)
					await uni.showLoading({
						title: "加载中",
						mask: true
					})
					await dispatch("checkDeviceService", deviceSuccess)
					await commit("setDevice", deviceSuccess)
					await dispatch("notifyBLECharacteristicValueChange", deviceSuccess)
					let timesDis = 0
					await store.watch((state) => state.roupeActCode, async (value) => {
						if (value.length && timesDis === 0) {
							timesDis = value
							let roupeData = await request(
								"/rope-device/searchRopeActiveCode", {
									uuid: deviceSuccess.uuid
								})
							await commit("setCloudActCode", roupeData.data.activeCode);
							await sendCode(roupeData, value)
							async function sendCode(roupeData, value) {
								console.log("接口取出的激活码:" + roupeData.data
									.activeCode);
								console.log("本机的激活码:" + value.slice(6, 14));
								if (value == "7701040000000083" || value ==
									"770104ffffffff87") {
									if (roupeData.data.activeCode) {
										// 连接成功后需要延时发送
										await dispatch(
											"writeBLECharacteristicValue", {
												buffer: "0x99,0x02,0x04," +
													formateCode16(
														roupeData.data
														.activeCode),
											});
										await dispatch(
											"writeBLECharacteristicValue", {
												buffer: "0x99,0x03,0x01,0x01",
											});
										await connectSuccess();
									} else {
										// 连接成功后需要延时发送
										await dispatch(
											'writeBLECharacteristicValue', {
												buffer: '0x99,0x03,0x01,0x02'
											}).then(res => {})
										await uni.closeBluetoothAdapter();
										uni.removeStorageSync("device_success");
										common.showToast('连接失败，您的激活码不匹配');
										uni.hideLoading();
									}
								} else {
									if (value.slice(6, 14) === roupeData.data
										.activeCode) {
										await dispatch(
											"writeBLECharacteristicValue", {
												buffer: "0x99,0x03,0x01,0x01",
											});
										await connectSuccess();
									} else {
										// 连接成功后需要延时发送
										await dispatch(
											'writeBLECharacteristicValue', {
												buffer: '0x99,0x03,0x01,0x02'
											}).then(res => {})
										await uni.closeBluetoothAdapter();
										uni.removeStorageSync("device_success");
										common.showToast('连接失败，您的激活码不匹配');
										uni.hideLoading();
									}
								}
							}

							function isIOS() {
								return !!navigator.userAgent.match(
										/\(i[^;]+;( U;)? CPU.+Mac OS X/) || navigator
									.userAgent.toLowerCase()
									.indexOf("iPhone") !== -1;
							}

							function getUniqueId(bf) {
								if (bf.byteLength === 24) {
									var buffer = bf.slice(3, 9);
								} else {
									var buffer = bf.slice(0, 6);
								}
								// var buffer = bf
								let mac = Array.prototype.map.call(new Uint8Array(
									buffer), x => ('00' + x.toString(
									16)).slice(-2)).join(
									':');
								return mac.toUpperCase()
							}

							function saveDeviceList(item) {
								let saveList = []
								let storageList = uni.getStorageSync("deviceList") ?
									JSON.parse(uni.getStorageSync("deviceList")) : []
								if (storageList && storageList.length) {
									if (storageList.length === 3) {
										storageList.shift()
									}
									storageList.push(item.uuid)
									uni.setStorageSync("deviceList", JSON.stringify([...
										new Set(storageList)
									]))
								} else {
									saveList.push(item.uuid)
									uni.setStorageSync("deviceList", JSON.stringify(
										saveList))
								}
							}
							async function connectSuccess() {
								dispatch("stopBluetoothDevicesDiscovery");
								uni.setStorageSync("device_success", JSON.stringify(
									deviceSuccess));
								saveDeviceList(deviceSuccess)
								await dispatch('writeBLECharacteristicValue', {
									buffer: '0x99,0x0D,0x04,' + formateCode(
										4, parseInt(new Date()
											.getTime() / 1000))
								})
								await dispatch('writeBLECharacteristicValue', {
									buffer: '0x99,0x09,0x00'
								})
								await dispatch('writeBLECharacteristicValue', {
									buffer: '0x99,0x0F,0x00'
								})
								await commit('setConnectSuccess', true)
								let res361 = await request(
									"/rope-connect/connectSuccess", {
										deviceNo: deviceSuccess
											.uuid, //获取设备信息（imei、imsi、uuid）的调整使用plus.device.getInfo方法
										uuid: deviceSuccess.uuid
									}, 'POST')
								console.log(deviceSuccess.uuid, 'asdsadasdasd');
								let routes = getCurrentPages(); // 获取当前打开过的页面路由数组
								var curRoute = ''
								if (isIOS) {
									curRoute = routes[routes.length - 1]
										.route // 获取当前页面路由，也就是最后一个打开的页面路由
								} else {
									curRoute = routes[routes.length - 1]
										.route // 获取当前页面路由，也就是最后一个打开的页面路由
								}
								console.log(deviceSuccess);
								uni.hideLoading();
								if (curRoute === 'pages/btLink/btLink') {
									// #ifdef MP-WEIXIN
									uni.navigateBack()
									// #endif
									// #ifndef MP-WEIXIN
									uni.switchTab({
										url: "/pages/tabbarSbml/home"
									})
									// #endif
								} else {
									resolve(true);
								}
							}
						}
					})
					await dispatch("writeBLECharacteristicValue", {
						buffer: "0x99,0x0B",
					})
				} catch (err) {
					console.log(err);
					uni.hideLoading();
					reject(err);
				}
			});
		},
		/**
		 * 监听蓝牙信息总方法
		 * @param {Object} item 设备信息
		 */
		notifyBLECharacteristicValueChange({
			dispatch,
			commit
		}, item) {
			return new Promise(async (resolve, reject) => {
				try {
					// 启用notify，必须先启用notify才能调用onBLECharacteristicValueChange
					await dispatch("openNotify", {
						deviceId: item.deviceId,
						serviceId: item.serviceId,
						characteristicId: item.characteristicId,
					})

					function ab2hex(buffer) {
						const hexArr = Array.prototype.map.call(
							new Uint8Array(buffer),
							function(bit) {
								return ("00" + bit.toString(16)).slice(-2);
							}
						);
						return hexArr.join("");
					}
					let pushList = []
					let timesout = ''
					await uni.onBLECharacteristicValueChange(async function(e) {
						var value = ab2hex(e.value);
						if (item.characteristicId == e.characteristicId) {
							// 更新到页面显示
							console.log("特征值: " + value);
							if (value.slice(0, 6) == "770104") {
								console.log("激活码变化: " + value);
								debounce(() => {
									commit("setRoupeActCode", value);
								}, 500)
							}
							// 770f为自由跳数量，后续需要单独存储记录
							if (value.slice(0, 4) == "770b" || value.slice(0, 4) ==
								'770f') {
								console.log("跳绳数量变化: " + value);
								commit("setEigenvalue", value);
							}
							if (value.slice(0, 6) == "77090b") {
								console.log("离线数据结构: " + value);
								let numbers = value.slice(12, 16)
								let times = value.slice(16, 20)
								let types = value.slice(6, 8)
								let startTime = value.slice(20, 28)
								let active = ''
								if (types == '00') {
									active = 2
								}
								if (types == '01') {
									active = 1
								}
								if (types == '02') {
									active = 0
								}
								pushList.push({
									seconds: parseInt(times, 16),
									num: parseInt(numbers, 16),
									ropeTime: new Date(parseInt(startTime, 16) *
										1000),
									isOffline: true,
									type: active
								})
								if (pushList.length) {
									clearTimeout(timesout)
									timesout = setTimeout(async () => {
										let res360 = await request(
											"/rope-device/upDataBatch", {
												data: JSON.stringify(
													pushList),
												uuid: item.uuid
											}, 'POST')
										pushList = []
										commit("setEigenState");
									}, 500)
								}
							}
							if (value.slice(0, 4) == "770e") {
								console.log("跳绳动态下发变化: " + value);
								commit("setRoupeStateValue", value);
							}
							if (value.slice(0, 6) == "771106") {
								console.log("自由跳自动结束: " + value);
								commit("setAutoRoupeStateValue", value);
							}
						}
					});
					resolve(true);
				} catch (err) {
					common.showToast("监听异常");
					reject(err);
					console.log(err);
				}
			});
		},
	},
});

export default store;