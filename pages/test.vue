<template>
	<view class="bt">
		<!-- <image class="bt_t" :src="cdn + '/static/btlink.png'"></image> -->
		<view class="bt_b">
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
				<button @click="handleSearch()">搜索</button>
				<button @click="handleStop()">结束</button>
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
					<view v-for="(item,index) in btList" :key="index" class="bt_b_t_l_s w_flex_center">
						<image :src="cdn+'/static/loop.png'"></image>
						<view class="bt_b_t_l_s_c">
							<view class="bt_b_t_l_s_c_t">
								{{item.name}}
							</view>
							<view class="bt_b_t_l_s_c_b">
								{{getUniqueId(item.advertisData)}}
							</view>
						</view>
						<view @click="connect(item)" class="bt_b_t_l_s_r">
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
					{{device.name}}
				</view>
				<view style="margin-top: 58rpx;" class="bt_b_t_l_s w_flex_center">
					<image :src="cdn+'/static/loop.png'"></image>
					<view class="bt_b_t_l_s_c">
						<view class="bt_b_t_l_s_c_t">
							{{device.uuid}}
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
					{{device.name}}
				</view>
				<view style="margin-top: 58rpx;" class="bt_b_t_l_s w_flex_center">
					<image :src="cdn+'/static/loop.png'"></image>
					<view class="bt_b_t_l_s_c">
						<view class="bt_b_t_l_s_c_t">
							{{device.uuid}}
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
			<view v-if="step === 6" class="bt_b_t4">
				<view class="top">本机的deviceId:<input type="text" v-model="device.deviceId"></view>
				<view class="top">本机write的serviceId:<input type="text" v-model="serviceId"></view>
				<view class="top">本机write的characteristicId:<input type="text" v-model="characteristicId"></view>
				<view class="top">本机notify的serviceId:0000FFF0-0000-1000-8000-00805F9B34FB</view>
				<view class="top">本机notify的characteristicId:0000FFF4-0000-1000-8000-00805F9B34FB</view>
				<view class="top">本机发送的消息:{{testValue}}</view>
				<view class="top">本机notify接收到的值:{{eigenvalue}}</view>
				<view class="w_flex_center">
					<button type="primary" @click="sendMessage('0x99,0x02,0x04,0x00,0x87,0xA2,0x38')"
						size="mini">激活</button>
					<button type="primary" @click="sendMessage('0x99,0x0B,0x00')"
						size="mini">获取激活码</button>
					<button type="primary" @click="sendMessage('0x99,0x03,0x01,0x01')" size="mini">校验激活响应激活码有效</button>
					<button type="primary" @click="sendMessage('0x99,0x03,0x01,0x02')" size="mini">校验激活响应激活码无效</button>
				</view>
				<view class="w_flex_center">
					<button type="primary" @click="sendMessage('0x99,0x04,0x03,0x00,0x00,0xFF')"
						size="mini">设置跳绳模式自由跳</button>
					<button type="primary" @click="sendMessage('0x99,0x04,0x03,0x01,0x00,0xFF')"
						size="mini">设置跳绳模式倒计时</button>
					<button type="primary" @click="sendMessage('0x99,0x04,0x03,0x02,0x00,0xFF')"
						size="mini">设置跳绳模式倒计数</button>
					<button type="primary" @click="sendMessage('0x99,0x04,0x03,0x03,0x00,0xFF')"
						size="mini">设置跳绳模式60s体侧</button>
				</view>
				<view class="w_flex_center">
					<button type="primary" @click="sendMessage('0x99,0x05,0x00')" size="mini">开始倒计时</button>
					<button type="primary" @click="sendMessage('0x99,0x06,0x00')" size="mini">开始倒计数</button>
					<button type="primary" @click="sendMessage('0x99,0x07,0x00')" size="mini">开始60s体侧</button>
				</view>
				<view class="w_flex_center">
					<button type="primary" @click="sendMessage('0x99,0x08,0x01,0x00')" size="mini">清零自由跳</button>
					<button type="primary" @click="sendMessage('0x99,0x08,0x01,0x01')" size="mini">清零倒计时</button>
					<button type="primary" @click="sendMessage('0x99,0x08,0x01,0x02')" size="mini">清零倒计数</button>
					<button type="primary" @click="sendMessage('0x99,0x08,0x01,0x03')" size="mini">清零60s体侧</button>
				</view>
				<view class="w_flex_center">
					<button type="primary" @click="sendMessage('0x99,0x09,0x00')" size="mini">获取最新30条离线数据</button>
					<button type="primary" @click="sendMessage('0x99,0x0A,0x00')" size="mini">获取固件版本号</button>
		<!-- 			<button type="primary" @click="sendMessage('0x99,0x21,0x64')" size="mini">固件文件</button>
					<button type="primary" @click="sendMessage('0x99,0x22,0x00')" size="mini">开始升级固件</button> -->
				</view>
				<view class="w_flex_center">
					<button type="primary" @click="sendMessage('0x99,0x0C,0x00')" size="mini">获取电量</button>
					<button type="primary" @click="sendMessage('0x99,0x0D,0x04,0x64,0x6A,0xC9,0xE2')" size="mini">设置时间戳</button>
				</view>
				<view class="top2 w_flex_center">
					<input type="text" placeholder="请输入自定义的消息" v-model="testValue">
					<button @click="sendMessage(testValue)" type="primary" size="mini">发送自定义消息</button>
				</view>
			</view>
		</view>
		<uni-popup style="z-index: 999;" ref="popup" type="center">
			<view :style="'background-image: url('+ cdn + '/static/home-back.png' +');'" class="app-popup"></view>
		</uni-popup>
		<uni-popup ref="popup2" type="bottom">
			<view class="popup_m">
				<view class="popup_m_t">
					ML1564748125
				</view>
				<image :src="cdn+'/static/loop.png'"></image>
				<view class="popup_m_d">是否连接该跳绳？</view>
				<view class="popup_m_b w_flex_center">
					<view style="color: #969696;" class="popup_m_b_s">
						取消
					</view>
					<view @click="linkLoop()" class="popup_m_b_s">
						连接
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	import common from '@/static/js/common.js';
	export default {
		data() {
			return {
				cdn: this.$cdn,
				step: 1,
				btList: this.$store.state.devicesList,
				device: this.$store.state.device,
				uuid: this.$store.state.uuid,
				eigenvalue: null,
				testValue: '',
				serviceId: '0000FFF0-0000-1000-8000-00805F9B34FB',
				serviceId24: '0000FD00-0000-1000-8000-00805F9B34FB',
				characteristicId: '0000FFF1-0000-1000-8000-00805F9B34FB',
				characteristicId24: '0000FD01-0000-1000-8000-00805F9B34FB'
			}
		},
		watch: {
			// 监听蓝牙设备
			'$store.state.eigenvalue': {
				immediate: true,
				deep: true,
				handler(e) {
					if (e.length > 0) {
						this.changeEigenValue(e)
					}
				}
			}
		},
		mounted() {
			if (this.$store.state.isOpenBle === false) {
				this.$refs.popup.open()
			}
			uni.onBluetoothAdapterStateChange(res => {
				this.$store.commit('openBluetoothAdapter')
				if (res.available) {
					this.$refs.popup.close()
				} else {
					this.$refs.popup.open()
				}
			});
		},
		onUnload() {
			this.$store.dispatch('stopBluetoothDevicesDiscovery').then(res => {}).catch(err => {})
		},
		onShow(){
			this.handleSearch();
		},
		methods: {
			handleSearch(){
					this.$store.commit('openBluetoothAdapter')
					setTimeout(() => {
						uni.startBluetoothDevicesDiscovery({
							allowDuplicatesKey: true, // 启用重复上报方便删除后可快速拿到设备
							success: res => {
								let checkId = 0
								uni.onBluetoothDeviceFound(res2 => {
									console.log(res2);  
									if(res2){
										this.handleStop()   
									}
								});
							},
							fail: err => {
								console.log(err);
							}
						})
					}, 300);
			},
			handleStop(){
				uni.stopBluetoothDevicesDiscovery({
					success: res3 => {
						console.log(res3,222222);
						// this.$store.dispatch('connect', newVal)
					},
					fail: err2 => {
						console.log(err2,333333);
					}
				})
			},
			sendMessage(message) {
				let bufferList = message.split(',')
				// 向蓝牙设备发送一个0x00的16进制数据
				const buffer = new ArrayBuffer(bufferList.length + 1)
				const dataView = new DataView(buffer)
				let CS = 0
				for (var i = 0; i < bufferList.length; i++) {
					dataView.setUint8(i, bufferList[i])
					CS += Number(bufferList[i])
				}
				dataView.setUint8(bufferList.length, CS ^ 0xFF)
				this.testValue = message
				this.writeBLECharacteristicValue(buffer)
			},
			writeBLECharacteristicValue(buffer) {
				let valuses = {
					deviceId: this.device.deviceId, //蓝牙设备 id
					serviceId: this.serviceId24, //蓝牙特征值对应服务的 uuid
					characteristicId: this.characteristicId24,
					value: buffer,
				}
				return new Promise((resolve, reject) => {
					uni.writeBLECharacteristicValue({
						...valuses,
						success(res) {
							common.showToast(JSON.stringify(res))
							resolve(true)
						},
						fail(res2) {
							console.log(JSON.stringify(res2));
							console.log(JSON.stringify(valuses));
							common.showToast(JSON.stringify(res2))
						}
					})
				})
			},
			changeEigenValue(e) {
				this.eigenvalue = e
			},
			checkBt() {
				this.$store.commit('openBluetoothAdapter')
				this.step = 2
				setTimeout(() => {
					this.$store.dispatch('startBluetoothDevicesDiscovery')
						.then(res => {
							console.log(res)
						})
						.catch(err => {
							console.log(err)
						})
				}, 2000)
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
			// 连接设备
			async connect(item) {
				this.device = item
				this.$store.commit('setDevice', item);
				this.$store.commit('setUuid', this.getUniqueId(item.advertisData));
				this.step = 4
				console.log(item.advertisData.byteLength);
				try {
					// 固定的serviceId,characteristicId请求notify功能
					if (item.advertisData.byteLength === 24) {
						var {
							serviceId,
							characteristicId
						} = require('@/static/js/sxsBalance24')
					} else {
						var {
							serviceId,
							characteristicId
						} = require('@/static/js/sxsBalance')
					}
					await this.$store.dispatch('createBLEConnection', item)
					// await this.$store.dispatch('checkDeviceService', {
					// 	deviceId: item.deviceId,
					// 	serviceId,
					// 	characteristicId
					// })
					item.serviceId = serviceId
					item.characteristicId = characteristicId
					this.device = item
					//关闭蓝牙查找
					this.$store.dispatch('stopBluetoothDevicesDiscovery').then(res => {}).catch(err => {})
					this.notifyBLECharacteristicValueChange(item)
					this.step = 5
				} catch (err) {
					// console.log(err);
					if (err.errMsg == "createBLEConnection:fail already connect") {
						this.step = 5
					} else {
						this.step = 3
					}
				}
			},
			// 监听信息
			async notifyBLECharacteristicValueChange(item) {
				let self = this;
				try {
					// 启用notify，必须先启用notify才能调用onBLECharacteristicValueChange
					await this.$store.dispatch('openNotify', {
						deviceId: item.deviceId,
						serviceId: item.serviceId,
						characteristicId: item.characteristicId
					})

					function ab2hex(buffer) {
						const hexArr = Array.prototype.map.call(
							new Uint8Array(buffer),
							function(bit) {
								return ('00' + bit.toString(16)).slice(-2)
							}
						)
						return hexArr.join('')
					}
					uni.onBLECharacteristicValueChange(function(e) {
						console.log('onBLECharacteristicValueChange: ' + JSON.stringify(e));
						var value = ab2hex(e.value);
						if (item.characteristicId == e.characteristicId) {
							// 更新到页面显示  
							console.log('特征值变化: ' + value);
							self.$store.commit('setEigenvalue', value);
						}
					});
				} catch (err) {
					common.showToast('监听异常');
				}
			},
			handleSuccess() {
				this.step = 6
			}
		}
	}
</script>

<style lang="scss" scoped>
	.bt_b_t4 {
		margin: 0 30rpx;
		padding-bottom: 20rpx;

		.top {
			margin-bottom: 40rpx;

			input {
				margin-top: 20rpx;
			}
		}

		.top2 {
			justify-content: space-between;

			input {
				border-bottom: 1px solid #000000;
				padding-left: 10rpx;
			}
		}

		.w_flex_center {
			margin-bottom: 40rpx;
			// justify-content: space-between;
			flex-wrap: wrap;

			button {
				margin: 10rpx;
			}

			border: 1px solid #E1E1E1;
			padding: 20rpx;
			border-radius: 20rpx;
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
			margin-bottom: 54rpx;
		}

		image {
			width: 320rpx;
			height: 320rpx;
			margin: 0 auto;
			margin-bottom: 28rpx;
		}

		.popup_m_d {
			font-size: 32rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;
			margin-bottom: 82rpx;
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
			// position: fixed;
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
</style>