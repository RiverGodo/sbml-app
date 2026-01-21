<template>
	<view class="bt">
		<view class="bt_m">
			<view class="bt_m_t1">
				我的蓝牙
			</view>
			<view v-if="deviceList.length" class="bt_m_t2">
				已配对设备
			</view>
			<view v-if="deviceList.length" class="bt_m_l">
				<view @click="historyConnect(item.uuid)" v-for="(item,index) of deviceList" :key="index"
					class="bt_m_l_s w_flex_center">
					<view class="bt_m_l_s_l">
						<image :src="cdn+'/static/loop.png'"></image>
					</view>
					<view class="bt_m_l_s_m">
						<view class="bt_m_l_s_m_t">
							{{item.nickName}}
						</view>
						<view class="bt_m_l_s_m_b">
							已保存
						</view>
					</view>
					<view class="bt_m_l_s_r w_flex_center">
						<view v-if="item.uuid === device.uuid" class="bt_m_l_s_r_l">已连接</view>
						<view v-else class="bt_m_l_s_r_l">未连接</view>
						<view @click.stop="navTo('/pages/btLink/linkDetail?id=' + item.uuid)" class="bt_m_l_s_r_r">
							<text class="iconfont">&#xe601;</text>
						</view>
					</view>
				</view>
			</view>
			<view class="bt_m_t3 w_flex_center">
				<view class="bt_m_t3_l">
					其他设备
				</view>
				<view class="bt_m_t3_r">
					<text class="iconfont">&#xe65b;</text>
				</view>
			</view>
			<view class="bt_m_l2">
				<view v-for="(item,index) in devicesList" :key="index" @click="connect(item)"
					class="bt_m_l2_s w_flex_center">
					<view class="bt_m_l2_s_l">{{item.deviceId}}</view>
					<text class="bt_m_l2_s_r iconfont">&#xe601;</text>
				</view>
			</view>
		</view>
		<!-- <image @click="$store.dispatch('stopBluetoothDevicesDiscovery')" class="bt_t" :src="cdn + '/static/btlink.png'">
		</image> -->
		<!-- <view class="bt_b">
			<view v-if="step === 1" class="bt_b_t1">
				<view class="bt_b_t_t">
					智能跳绳开机
				</view>
				<view class="bt_b_t_m">
					长按跳绳手柄开机键开机
				</view>
				<view class="bt_b_t_m">
					手柄蓝牙指示灯常亮，即连接成功
				</view>
				<view @click="checkBt()" class="bt_b_btn">
					下一步
				</view>
			</view>
			<view v-if="step === 2" class="bt_b_t2">
				<image class="bt_load" :src="cdn + '/static/load.png'"></image>
				<view class="bt_b_t_t">
					正在搜索设备
				</view>
				<view class="bt_b_t_m">
					保持设备在手机的10米内
				</view>
				<view class="bt_b_t_l">
					<view v-for="(item,index) in devicesList" :key="index" @click="connect(item)"
						class="bt_b_t_l_s w_flex_center">
						<image :src="cdn+'/static/loop.png'"></image>
						<view class="bt_b_t_l_s_c">
							<view class="bt_b_t_l_s_c_t">
								{{item.name}}
							</view>
							<view class="bt_b_t_l_s_c_b">
								{{getUniqueId(item.advertisData)}}
							</view>
						</view>
						<view class="bt_b_t_l_s_r">
							快速连接
						</view>
					</view>
				</view>
			</view>
			<view v-if="step === 3" class="bt_b_t3">
				<text class="iconfont">&#xe791;</text>
				<view class="bt_b_t_t">
					神比孖良智能跳绳
				</view>
				<view class="bt_b_t_m">
					请确认设备已开启 </br>
					保持设备在手机的10米内
				</view>
				<view class="bt_b_t_b">
					<view @click="checkBt()" class="bt_b_t_b_t">重新搜索</view>
					<view @click="step = 1" class="bt_b_t_b_b">连接向导</view>
				</view>
			</view>
			<view v-if="step === 4" class="bt_b_t4">
				<image class="bt_load" :src="cdn + '/static/load.png'"></image>
				<view class="bt_b_t_t">
					正在连接设备
				</view>
				<view class="bt_b_t_t">
					{{deviceLocal.name}}
				</view>
				<view style="margin-top: 58rpx;" class="bt_b_t_l_s w_flex_center">
					<image :src="cdn+'/static/loop.png'"></image>
					<view class="bt_b_t_l_s_c">
						<view class="bt_b_t_l_s_c_t">
							{{deviceLocal.uuid}}
						</view>
						<view style="color: #FF712D;" class="bt_b_t_l_s_c_b">
							正在连接
						</view>
					</view>
				</view>
			</view>
			<view v-if="step === 5" class="bt_b_t3">
				<text class="iconfont">&#xe669;</text>
				<view class="bt_b_t_t">
					连接成功
				</view>
				<view class="bt_b_t_t">
					{{deviceLocal.name}}
				</view>
				<view style="margin-top: 58rpx;" class="bt_b_t_l_s w_flex_center">
					<image :src="cdn+'/static/loop.png'"></image>
					<view class="bt_b_t_l_s_c">
						<view class="bt_b_t_l_s_c_t">
							{{deviceLocal.uuid}}
						</view>
						<view style="color: #FF712D;" class="bt_b_t_l_s_c_b">
							已连接
						</view>
					</view>
				</view>
				<view @click="handleSuccess()" class="bt_b_btn">
					确 定
				</view>
			</view>
		</view> -->
		<!-- 		<uni-popup style="z-index: 999;" ref="popup" type="center">
			<view :style="'background-image: url('+ cdn + '/static/home-back.png' +');'" class="app-popup"></view>
		</uni-popup> -->
		<uni-popup ref="popup2" class="popup" type="center">
			<view @click="$refs.popup2.close()" class="popup_m">
				<view class="popup_m_t">
					设备上确认连接
				</view>
				<view class="popup_m_d">如图所示，短按跳绳按键，确认连接</view>
				<image :src="cdn+'/static/loop-teach.png'"></image>
			</view>
		</uni-popup>
		<view v-if="showPay" @click="showPay = false" class="ud_u">
			<view class="pay">
				<view class="pay_t w_flex_center">
					<view class="pay_t_l">
						保证金充值（可退）
					</view>
					<view class="pay_t_r">
						￥{{money}}元
					</view>
				</view>
				<view class="pay_m w_flex_center">
					<text class="iconfont">&#xe623;</text>
					为确保合规用绳，需缴纳保证金 可随时退回付款账户
				</view>
				<view class="pay_p w_flex_center">
					<text class="iconfont wxicon">
						&#xe65c;
					</text>
					微信支付
					<text class="iconfont righticon">
						&#xe669;
					</text>
				</view>
				<view @click="handlePay()" class="pay_b">
					保证金充值
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import common from '@/static/js/common.js';
	import {
		mapState
	} from 'vuex'
	export default {
		data() {
			return {
				curType: 'wxpay',
				cdn: this.$cdn,
				step: 1,
				showPay: false,
				deviceLocal: {},
				money: 0,
				timeout: '',
				deviceList: []
			}
		},
		watch:{
			'$store.state.devicesList': {
				immediate: true,
				deep: true,
				handler(e) {
					if (e.length) {
						if(this.$refs.popup2){
							this.$refs.popup2.close()
						}
					}
				}
			},
		},
		computed: {
			...mapState(['devicesList', 'device', 'uuid', 'autoList'])
		},
		created() {
			this.$store.commit('setDevicesList', [])
		},
		mounted() {
			uni.onBluetoothAdapterStateChange(res => {
				this.$store.commit('openBluetoothAdapter')
			});
		},
		onHide() {
			this.$store.dispatch('stopBluetoothDevicesDiscovery')
		},
		onLoad(options) {
			if (options && options.back) {
				let item = uni.getStorageSync("device_msg");
				this.connnectSuccess(JSON.parse(item))
			}
		},
		onShow() {
			this.openBle()
			setTimeout(() => {
				this.deviceList = []
				// this.$refs.popup2 && this.$refs.popup2.open()
				this.checkBt()
				let btList = []
				btList = uni.getStorageSync("deviceList") ? JSON.parse(uni.getStorageSync("deviceList")) : [],
					btList.forEach((element) => {
						this.$get('/rope-device/searchRopeDataMsg', {
							uuid: element
						}).then(res => {
							res.data.uuid = element
							this.deviceList.push(res.data)
						})
					})
			}, 500)
		},
		methods: {
			async historyConnect(id) {
				if (id === this.device.uuid) {
					common.showToast("您已连接此绳子")
				} else {
					const res3 = await this.$get('/rope-connect/otherConnected', {
						uuid: id
					})
					if (res3.data) {
						uni.showModal({
							title: "提示",
							content: "您的绳子已被他人连接，是否确定断开他人连接",
							success: async (res) => {
								if (res.confirm) {
									let ddd = await this.$post('/rope-connect/unlockConnect', {
										uuid: id
									});
									this.$util.msg("断开他人连接成功")
									setTimeout(async () => {
										await this.realConnect(id)
									}, 3000)
								}
							}
						})
					} else {
						this.realConnect(id)
					}
				}
			},
			realConnect(id){
				let device = ''
				this.autoList.forEach((element) => {
					if (element.buffer === id) {
						device = element
					}
				})
				if (device) {
					this.connect(device)
				} else {
					uni.showModal({
						title: '连接不成功',
						content: '请确定绳子已打开，并且在通信范围内',
						confirmColor: "#FC5C39",
						showCancel: false
					});
				}
			},
			openBle() {
				// #ifdef APP-PLUS
				if (!this.$store.state.isOpenBle) {
					uni.showModal({
						title: '提示',
						content: '请先去打开蓝牙',
						success: function(res) {
							if (res.confirm) {
								let BluetoothAdapter, BAdapter
								BluetoothAdapter = plus.android.importClass(
									'android.bluetooth.BluetoothAdapter')
								BAdapter = BluetoothAdapter.getDefaultAdapter()
								BAdapter.enable()
							}
						},
						showCancel: true,
					});
				}
				// #endif
			},
			async checkBt() {
				this.openBle()
				await this.$store.commit('setDevicesList', [])
				await this.$store.commit('openBluetoothAdapter')
				await this.$store.dispatch('startBluetoothDevicesDiscovery').then(res => {
					this.step = 2
					this.$refs.popup2.open()
				})
				this.timeout = setTimeout(() => {
					if(!this.devicesList.length){
						this.step = 3
					}
				},20000)
			},
			getUniqueId(bf) {
				if (bf.byteLength === 24) {
					var buffer = bf.slice(3, 9);
				} else {
					var buffer = bf.slice(0, 6);
				}
				let mac = Array.prototype.map.call(new Uint8Array(buffer), x => ('00' + x.toString(16)).slice(-2)).join(
					':');
				return mac.toUpperCase()
			},
			async goToPay() {
				let res4 = await this.$get('/rope-device/getBuyMessage')
				this.money = res4.data.money
				this.showPay = true
			},
			async checkUserPay(item) {
				const res6 = await this.$get('/rope-device/searchUnbindOrder')
				var that = this
				if (res6.data) {
					uni.showModal({
						title: '提示',
						content: '是否绑定此绳子',
						success: function(res) {
							if (res.confirm) {
								that.$get('/rope-device/bindOrder', {
									uuid: item.uuid
								}).then(res7 => {
									common.showToast('绑定成功');
									that.checkFillMsg(item)
								})
							} else if (res.cancel) {
								that.goToPay();
							}
						},
						showCancel: true,
					});
				} else {
					this.goToPay();
				}
			},
			jumpFillDataPage(item) {
				uni.setStorageSync("device_msg", JSON.stringify(item));
				uni.redirectTo({
					url: '/pages/uploadData/uploadData?type=btLink&linkUuid=' + item.uuid
				})
			},
			// 连接设备
			async connect(item) {
				item.advertisDataLength = item.advertisData.byteLength
				item.uuid = this.getUniqueId(item.advertisData)
				this.deviceLocal = item
				const res = await this.$get('/rope-device/searchPay', {
					uuid: item.uuid
				})
				if (!res.data) {
					//如果没付过款
					//先检查是否有可绑定的订单
					this.checkUserPay(item);
				} else {
					//如果付过款了
					this.checkFillMsg(item);
				}
			},
			async checkFillMsg(item) {
				const ropeData = await this.$get('/rope-device/searchRopeDataMsg', {
					uuid: item.uuid
				})
				let result = ropeData.data;
				if (!result.name) {
					//还未填充学生信息
					if (!result.isOwner) {
						common.showToast('您不是绳子的拥有者,请联系家长先填写学生信息!')
					} else {
						//跳填充学生信息的表单提交页
						this.jumpFillDataPage(item);
					}
				} else {
					//正常逻辑
					// #ifdef MP-WEIXIN
					if (result.isOwner) {
						this.navTo('/pages/download/app');
						return;
					}
					// #endif
					this.connnectSuccess(item);
				}
			},
			async connnectSuccess(item) {
				this.deviceLocal = item
				this.step = 4
				// 固定的serviceId,characteristicId请求notify功能
				if (item.advertisDataLength === 24) {
					var {
						serviceId,
						characteristicId,
						writeServiceId,
						writeCharacteristicId
					} = require('@/static/js/sxsBalance24')
				} else {
					var {
						serviceId,
						characteristicId,
						writeServiceId,
						writeCharacteristicId
					} = require('@/static/js/sxsBalance')
				}
				item.serviceId = serviceId
				item.characteristicId = characteristicId
				try {
					await this.$store.dispatch('connect', item).then(res => {
						console.log(res, 'btLink连接成功');
						// this.saveDeviceList(item)
						this.handleSuccess()
					})
				} catch (err) {
					console.log(err, 'btLink连接失效');
					uni.closeBLEConnection({
						deviceId: item.deviceId
					})
					this.$store.commit('setDevice', {});
					common.showToast(err);
					this.step = 3
				}
			},
			saveDeviceList(item) {
				let saveList = []
				let storageList = JSON.parse(uni.getStorageSync("deviceList"))
				if (storageList && storageList.length) {
					if (storageList.length === 3) {
						storageList.shift()
					}
					storageList.push(item)
					uni.setStorageSync("deviceList", JSON.stringify(storageList))
				} else {
					saveList.push(item)
					uni.setStorageSync("deviceList", JSON.stringify(saveList))
				}
			},
			handleSuccess() {
				this.$store.dispatch('stopBluetoothDevicesDiscovery')
				this.$store.commit('setDevicesList', [])
				// uni.navigateBack()
				// #ifdef MP-WEIXIN
				uni.navigateBack()
				// #endif
				// #ifndef MP-WEIXIN
				uni.switchTab({
					url: "/pages/tabbarSbml/home"
				})
				// #endif
			},
			async AppPay() {
				const res3 = await this.$post('/rope-device/payRope', {
					platform: 'app',
					payWay: 0,
					uuid: this.deviceLocal.uuid
				})
				// console.log(res3);
				const payParams = {
					provider: this.curType,
					orderInfo: {
						appid: res3.data.appId, // 微信开放平台 - 应用 - AppId，注意和微信小程序、公众号 AppId 可能不一致
						noncestr: res3.data.nonceStr, // 随机字符串
						package: "Sign=WXPay", // 固定值
						partnerid: res3.data.partnerId, // 微信支付商户号
						prepayid: res3.data.prepayId, // 统一下单订单号 
						timestamp: res3.data.timestamp, // 时间戳（单位：秒）
						sign: res3.data.sign // 签名，这里用的 MD5/RSA 签名
					},
					success: e => {
						this.$util.msg('支付成功');
						// this.step = 1
					},
					fail: err => {
						// this.$refs.confirmBtn.stop();
						if (err.errMsg.indexOf('取消') > -1 || err.errMsg.indexOf('cancel') > 1 || err.errMsg
							.indexOf('-2') > -1) {
							this.$util.msg('取消支付');
						} else {
							this.$util.msg('支付遇到错误，请稍候重试');
							console.log(err);
						}
					}
				};
				console.log(payParams);
				uni.requestPayment(payParams);
			},
			async handlePay() {
				if (this.deviceLocal.uuid) {
					// common.showToast("请扫回执码进行支付")
					// #ifdef MP-WEIXIN
					const res = await this.$post('/rope-device/payRope', {
						payWay: 0,
						uuid: this.deviceLocal.uuid
					})
					let orderInfo = {
						"timeStamp": String(res.data.timestamp),
						"nonceStr": res.data.nonceStr,
						"package": 'prepay_id=' + res.data.prepayId,
						"signType": 'MD5',
						"paySign": res.data.sign,
						"provider": 'wxpay'
					}
					uni.requestPayment({
						...orderInfo,
						success: (e) => {
							console.log('success:' + JSON.stringify(e));
							// success:{"errMsg":"requestPayment:ok"}
							if (e.errMsg === "requestPayment:ok") {
								//已支付
								this.checkFillMsg(this.deviceLocal)
							} else {
								//未支付
							}
							// console.log('success:' + JSON.stringify(e));
						},
						fail: (err2) => {
							// fail:{"errMsg":"requestPayment:fail cancel"}
							console.log('fail:' + JSON.stringify(err2));
						}
					});
					// #endif
					// #ifdef APP-PLUS
					this.AppPay()
					// #endif
				} else {
					this.navTo('/pages/btLink/btLink')
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.bt_m {
		margin: 0 30rpx;

		image {
			width: 140rpx;
			height: 140rpx;
			// margin-right: 32rpx;
		}

		.bt_m_l2 {
			margin-left: 20rpx;
			margin-right: 60rpx;

			.bt_m_l2_s {
				margin-bottom: 67rpx;
			}

			.bt_m_l2_s_l {
				font-size: 32rpx;
				font-family: Arial;
				font-weight: bold;
				color: #000000;
				margin-right: auto;
			}
		}

		.bt_m_t3 {
			margin-top: 60rpx;
			margin-left: 20rpx;
			margin-right: 44rpx;
			margin-bottom: 57rpx;

			.bt_m_t3_l {
				font-size: 32rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
			}

			.bt_m_t3_r {
				width: 46rpx;
				height: 46rpx;
				background: #E6E6E6;
				border-radius: 50%;
				margin-left: auto;
				text-align: center;
			}
		}

		.bt_m_t1 {
			font-size: 48rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			margin-top: 70rpx;
			margin-bottom: 56rpx;
		}

		.bt_m_t2 {
			font-size: 32rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			margin-bottom: 34rpx;
		}

		.bt_m_l_s {
			// width: 690rpx;
			height: 180rpx;
			background: #F6F6F6;
			border-radius: 20rpx;
			padding: 0 42rpx;
			margin-bottom: 30rpx;

			// justify-content: space-between;
			.bt_m_l_s_m {
				margin-left: 26rpx;
				margin-right: auto;

				.bt_m_l_s_m_t {
					font-size: 36rpx;
					font-family: Arial;
					font-weight: bold;
					color: #000000;
					margin-bottom: 24rpx;
				}

				.bt_m_l_s_m_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
				}
			}

			.bt_m_l_s_r {
				.bt_m_l_s_r_l {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					margin-right: 17rpx;
				}

				.bt_m_l_s_r_r {
					width: 46rpx;
					height: 46rpx;
					background: #E6E6E6;
					border-radius: 50%;

					text {
						font-size: 26rpx;
						color: #969696;
						line-height: 23px;
						margin-left: 6rpx;
					}
				}
			}
		}
	}

	.popup {
		.iconfont {
			position: absolute;
			font-size: 124rpx;
			color: #FFFFFF;
			left: 0;
			right: 0;
			margin: auto;
			display: block;
			width: 124rpx;
			height: 124rpx;
		}
	}

	.ud_u {
		.pay {
			position: fixed;
			bottom: 0;
			left: 0;
			right: 0;
			width: 100%;
			margin: auto;
			background: #FFFFFF;
			border-radius: 40rpx 40rpx 0rpx 0rpx;
			padding: 0 30rpx;
			padding-top: 53rpx;
			padding-bottom: 30rpx;

			.pay_b {
				width: 690rpx;
				height: 80rpx;
				background: #FF6E2E;
				border-radius: 40rpx;
				margin-bottom: 30rpx;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				line-height: 80rpx;
				text-align: center;
			}

			.pay_p {
				border: 1px solid #E1E1E1;
				border-radius: 40rpx;
				padding: 20rpx 42rpx;
				margin-bottom: 48rpx;

				.wxicon {
					font-size: 50rpx;
					margin-right: 18rpx;
					font-weight: normal;
					color: #01CF79;
				}

				font-size: 28rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #000000;

				.righticon {
					margin-left: auto;
					font-size: 41rpx;
					color: #FF6B2E;
				}

				// line-height: 56rpx;
			}

			.pay_m {
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #000000;
				line-height: 56rpx;
				margin-bottom: 80rpx;

				text {
					font-size: 90rpx;
					color: #409eff;
					margin-right: 26rpx;
					font-weight: normal;
				}
			}

			.pay_t {
				justify-content: space-between;
				padding-bottom: 75rpx;

				.pay_t_l {
					font-size: 32rpx;
					font-family: PingFang SC;
					font-weight: bold;
					color: #000000;
					// line-height: 80rpx;
				}

				.pay_t_r {
					font-size: 36rpx;
					font-family: PingFang SC;
					font-weight: bold;
					color: #F30A0A;
					// line-height: 56rpx;
				}
			}
		}
	}

	.ud_u {
		position: fixed;
		width: 100vw;
		height: 100vh;
		background: rgba(0, 0, 0, 0.5);
		top: 0;
		right: 0;
		left: 0;
		bottom: 0;
		margin: auto;
		z-index: 999;

		image {
			width: 589.9rpx;
			height: 800rpx;
			margin: 0 auto;
			margin-top: 308rpx;
		}

		.ud_u_l {
			width: 381rpx;
			height: 29rpx;
			background: #FFFFFF;
			border: 1px solid #FFAE26;
			border-radius: 14rpx;
			margin: 0 auto;
			margin-top: 43rpx;
			margin-bottom: 23rpx;
			// overflow: hidden;

			.ud_u_l_m {
				background: #FFAE26;
				// width: 70%;
				height: 100%;
				text-align: center;
				font-size: 26rpx;
				font-family: PingFang SC;
				font-weight: 400;
				color: #FFFFFF;
				line-height: 28rpx;
				position: relative;
				border-radius: 14rpx;

				image {
					width: 34rpx;
					height: 36rpx;
					margin: 0;
					position: absolute;
					right: -10rpx;
					top: -8rpx;
					z-index: 2;
				}
			}
		}

		.ud_u_b {
			font-size: 26rpx;
			font-family: PingFang SC;
			font-weight: 400;
			color: #FFFFFF;
			// line-height: 80rpx;
			text-align: center;
		}
	}

	.bt_b_t_l {

		margin-top: 58rpx;
		height: 404rpx;
		overflow: auto;
		padding-top: 10rpx;
		padding-bottom: 10rpx;

	}

	.bt_b_t_l_s {
		background: #FFFFFF;
		border-radius: 30rpx;
		box-shadow: 1rpx 1rpx 10rpx rgba(0, 0, 0, .1);
		margin: 0 30rpx;
		margin-bottom: 36rpx;
		padding-top: 26rpx;
		padding-bottom: 18rpx;
		padding-left: 32rpx;
		padding-right: 37rpx;

		// justify-content: space-between;
		image {
			width: 140rpx;
			height: 140rpx;
			margin-right: 32rpx;
		}

		.bt_b_t_l_s_c_t {
			font-size: 28rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;
			// line-height: 43rpx;
			margin-bottom: 26rpx;
		}

		.bt_b_t_l_s_c_b {
			font-size: 26rpx;
			font-family: PingFang SC;
			font-weight: 400;
			color: #000000;
			text-align: left;
		}

		.bt_b_t_l_s_r {
			width: 151rpx;
			height: 50rpx;
			background: #FF712D;
			border-radius: 25rpx;
			text-align: center;
			font-size: 26rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #FFFFFF;
			line-height: 50rpx;
			margin-left: auto;
		}
	}

	.bt_b_t4 {
		margin-top: 61rpx;
	}

	.bt_b_t_b {
		margin-top: 92rpx;

		.bt_b_t_b_t {
			width: 400rpx;
			height: 80rpx;
			background: #FF712D;
			border-radius: 40rpx;
			margin: 0 auto;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			line-height: 80rpx;
			margin-bottom: 29rpx;
		}

		.bt_b_t_b_b {
			width: 400rpx;
			height: 80rpx;
			border: 1px solid #969696;
			border-radius: 40rpx;
			margin: 0 auto;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #969696;
			line-height: 80rpx;
		}
	}

	.bt_b_t3 {
		margin-top: 64rpx;
		text-align: center;

		text {
			font-size: 80rpx;
			color: #FF712D;
			margin-bottom: 29rpx;
			display: block;
		}
	}

	.popup_m {
		background: #FFFFFF;
		border-radius: 30rpx;
		margin: 0 30rpx;
		margin-bottom: 20rpx;
		padding: 0 50rpx;
		padding-top: 70rpx;
		padding-bottom: 47rpx;
		text-align: center;

		.popup_m_t {
			font-size: 36rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;
			margin-bottom: 30rpx;
		}

		image {
			width: 520.1rpx;
			height: 340.7rpx;
			margin: 0 auto;
			// margin-bottom: 44rpx;
		}

		.popup_m_d {
			font-size: 28rpx;
			font-family: PingFang SC;
			color: #969696;
			margin-bottom: 52rpx;
		}

		.popup_m_b {
			justify-content: space-between;

			.popup_m_b_s {
				width: 280rpx;
				height: 100rpx;
				background: rgba(150, 150, 150, 0.1);
				border-radius: 50rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #000000;
				line-height: 100rpx;
			}
		}
	}

	.bt_b_t1 {
		margin-top: 60rpx;
	}

	.bt_b_t2 {
		margin-top: 65rpx;
	}

	.bt_load {
		width: 80rpx;
		height: 80rpx;
		margin: 0 auto;
		margin-bottom: 32rpx;
		animation-iteration-count: infinite;
		animation-name: loading;
		animation-duration: 2000ms;
		animation-delay: 200ms;
		animation-timing-function: ease-in-out;
	}


	@keyframes loading {
		0% {
			transform: rotate(0deg);
		}

		100% {
			transform: rotate(360deg);
		}
	}

	.bt_b_btn {
		position: fixed;
		width: 690rpx;
		height: 80rpx;
		background: #FF712D;
		border-radius: 40rpx;
		font-size: 28rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		line-height: 80rpx;
		left: 0;
		right: 0;
		bottom: 20rpx;
		margin: auto;
		text-align: center;
	}

	.bt_b_t_t {
		font-size: 28rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #000000;
		// margin-top: 60rpx;
		margin-bottom: 34rpx;
		text-align: center;
	}

	.bt_b_t_m {
		font-size: 26rpx;
		font-family: PingFang SC;
		font-weight: 400;
		color: #000000;
		margin-bottom: 30rpx;
		text-align: center;
	}

	.bt {
		.bt_t {
			width: 100%;
			height: 750rpx;
		}

		.bt_b {
			width: 100%;
			position: fixed;
			background: #FFFFFF;
			border-radius: 30rpx;
			left: 0;
			right: 0;
			left: 0;
			bottom: 0;
			margin: auto;
			height: 812rpx;
		}
	}

	.app-popup {
		width: 460rpx;
		height: 407rpx;
		background-repeat: no-repeat;
		background-size: 100% 100%;
		position: relative;

		.popup_btn {
			position: absolute;
			bottom: 45rpx;
			margin: 0 38rpx;

			.popup_btn_l {
				width: 180rpx;
				height: 80rpx;
				background: rgba(150, 150, 150, 0.1);
				border-radius: 40rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #969696;
				line-height: 80rpx;
				text-align: center;
				margin-right: 12rpx;
			}

			.popup_btn_r {
				width: 180rpx;
				height: 80rpx;
				background: #FF712D;
				border-radius: 40rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #FFFEFE;
				line-height: 80rpx;
				text-align: center;
				margin-left: 12rpx;
			}
		}
	}

	.bt_b_t_l_s_c_t {
		width: 200rpx;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.bt_b_t_l_s_c_b {
		width: 200rpx;
		// overflow: hidden;
		// text-overflow: ellipsis;
	}
</style>