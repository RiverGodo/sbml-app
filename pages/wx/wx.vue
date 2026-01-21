<template>
	<view class="app">
		<view :style="'background-image: url('+ backImg +');'" class="app_t">
			<view class="app_t_t w_flex_center">
				<image v-if="userInfo.headImg" class="app_t_i" :src="cdn + userInfo.headImg"></image>
				<view v-if="userInfo.nickName" class="app_t_r w_flex_start">
					{{userInfo.nickName}}
				</view>
				<view v-else class="app_t_r w_flex_start">
					神比孖良
				</view>
			</view>
			<view class="app_t_m w_flex_center">
				<view v-if="device.uuid" class="app_t_m_l">
					<view class="app_t_m_l_s">
						当前“{{name ? name : device.name}}”连接
					</view>
					<view class="app_t_m_l_s">
						跳绳ID：{{device.uuid}}
					</view>
				</view>
				<view v-else class="app_t_m_l">
					<view class="app_t_m_l_s">
						当前“--”连接
					</view>
					<view class="app_t_m_l_s">
						跳绳ID：--
					</view>
				</view>
				<view class="app_t_m_r">
					<text @click="disConnect()" v-if="device.uuid">断开连接</text>
					<text @click="connect()" v-else>连接跳绳</text>
				</view>
			</view>
		</view>
		<view v-if="reloadList" class="app_m">
			<view class="app_h">
				<view class="app_h_t">
					历史数据
				</view>
				<view class="app_h_tt w_flex_center">
					<view style="width: 52rpx;" class="app_h_tt_s">全选</view>
					<view style="width: 140rpx;text-align: center;" class="app_h_tt_s">时间</view>
					<view style="width: 52rpx;" class="app_h_tt_s">模式</view>
					<view style="width: 52rpx;" class="app_h_tt_s">次数</view>
					<view style="width: 52rpx;" class="app_h_tt_s">用时</view>
					<!-- <view style="width: 52rpx;" class="app_h_tt_s">上传</view> -->
				</view>
				<view class="app_h_tm">
					<mescroll-uni height="48%" ref="mescrollRef" @init="mescrollInit" @down="downCallback"
						:up="upOption" @up="loadData">
						<checkbox-group class="uni-list" @change="checkboxChange">
							<label class="uni-list-cell uni-list-cell-pd" v-for="(item,index) in list" :key="item.id">
								<view class="app_h_tm_m w_flex_center">
									<checkbox color="#FF712D"
										style="transform:scale(0.7);width: 52rpx;border-radius: 50%;" :value="item.id">
									</checkbox>
									<view style="width: 140rpx;text-align: center;" class="app_h_tm_s">
										{{new Date(item.createTime).getTime() | friendDate('Y/m/d')}}
									</view>
									<view style="width: 52rpx;" class="app_h_tm_s">
										{{item.type === 0 ? '计数' : item.type === 1 ? '计时' : '自由'}}
									</view>
									<view style="width: 52rpx;" class="app_h_tm_s">
										{{item.total}}
									</view>
									<view style="width: 52rpx;" class="app_h_tm_s">
										{{formatTime2(item.seconds)}}
									</view>
									<!-- <view style="width: 52rpx;background: #FF712D;color: #fff;" class="app_h_tm_s">
										上传
									</view> -->
								</view>
								<!-- <view>{{item}}</view> -->
							</label>
						</checkbox-group>
					</mescroll-uni>
				</view>
				<view class="app_h_tb w_flex_center">
					<view style="width: 90%;" @click="upHistoryData()" class="app_h_tb_l">上传数据</view>
					<!-- <view @click="delHistoryData()" class="app_h_tb_r">删除数据</view> -->
				</view>
			</view>
		</view>
		<uni-popup :is-mask-click="false" :mask-click="false" style="z-index: 999;" ref="popup" type="center">
			<view :style="'background-image: url('+ cdn + '/static/home-back.png' +');'" class="app-popup">
				<view class="popup_btn w_flex_center">
					<view @click="$refs.popup.close()" class="popup_btn_l">
						取消
					</view>
					<view @click="connect()" class="popup_btn_r">
						连接
					</view>
				</view>
			</view>
		</uni-popup>
		<view v-if="showToast" class="ud_u">
			<image :src="cdn + '/static/up-back.png'"></image>
			<view class="ud_u_l">
				<view :style="'width:' + percent + '%'" class="ud_u_l_m">
					<image :src="cdn + '/static/percen.png'"></image>
				</view>
			</view>
			<view class="ud_u_b">
				数据上传中，请稍后
			</view>
		</view>
	</view>
</template>

<script>
	import common from '@/static/js/common.js';
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import {
		mapState
	} from 'vuex';
	export default {
		mixins: [MescrollMixin],
		data() {
			return {
				upOption: {
					page: {
						size: 11
					},
					noMoreSize: 1,
					textNoMore: "我也是有底线的~",
					empty: {
						icon: '/static/images/empty/default.png'
					},
				},
				backImg: this.$cdn + '/static/home-top.png',
				bigBtn: this.$cdn + '/static/big-button.png',
				uploadNumber: '',
				duration: '',
				cdn: this.$cdn,
				device: {},
				showToast: false,
				percent: 0,
				name: null,
				active: '',
				duationActive: '',
				pushList: [],
				list:[],
				reloadList:true,
				historyValue: []
			}
		},
		computed: {
			...mapState(['userInfo'])
		},
		onUnload() {
			this.$store.dispatch('stopBluetoothDevicesDiscovery')
		},
		onShow() {
			this.$store.dispatch('getUserInfo');
			uni.onBluetoothAdapterStateChange(res => {
				// 该方法监听设备的蓝牙是否开启
				this.$store.commit('openBluetoothAdapter')
				if (res.available) {
					this.$refs.popup.close()
				} else {
					// this.$store.commit('setDevice', {});
					this.$refs.popup.open()
				}
			});
			if(this.$util.isEmpty(this.userInfo.name)){
				this.list = []
			}
			uni.onBLEConnectionStateChange(res => {
				// 该方法回调中可以用于处理连接意外断开等异常情况
				// console.log(`device ${res.deviceId} state has changed, connected: ${res.connected}`);
				if (!res.connected) {
					this.$store.commit('setDevice', {});
					common.showToast('设备已断开');
					this.list = []
				}
			});
			if (this.device.uuid) {
				this.checkLoop(this.device)
			}
		},
		computed: {
			...mapState(['userInfo'])
		},
		onUnload() {
			this.$store.dispatch('stopBluetoothDevicesDiscovery')
		},
		onShow() {
			this.$store.dispatch('getUserInfo');
			uni.onBluetoothAdapterStateChange(res => {
				// 该方法监听设备的蓝牙是否开启
				this.$store.commit('openBluetoothAdapter')
				if (res.available) {
					this.$refs.popup.close()
				} else {
					// this.$store.commit('setDevice', {});
					this.$refs.popup.open()
				}
			});
			uni.onBLEConnectionStateChange(res => {
				// 该方法回调中可以用于处理连接意外断开等异常情况
				// console.log(`device ${res.deviceId} state has changed, connected: ${res.connected}`);
				if (!res.connected) {
					this.$store.commit('setDevice', {});
					common.showToast('设备已断开');
				}
			});
			if (this.device.uuid) {
				this.checkLoop(this.device)
			}
			this.refresh()
		},
		watch: {
			// 监听蓝牙设备
			'$store.state.device': {
				immediate: true,
				deep: true,
				handler(e) {
					this.device = e
					if (e.uuid) {
						this.checkLoop(e)
					}
				}
			},
			'$store.state.eigenState': {
				immediate: true,
				deep: true,
				handler(e) {
					this.refresh()
				}
			}
		},
		methods: {
			refresh() {
				// console.log(2222);
				this.mescroll && this.mescroll.resetUpScroll(false)
			},
			async upHistoryData() {
				if (!this.historyValue.length) {
					common.showToast("请至少上传一条数据")
					return
				}
				// 上传历史数据需要给状态，已上传未上传，不能直接删除数据
				let resHistory = await this.$post('/rope-device/saveDataBatch', {
					ids: JSON.stringify(this.historyValue)
				})
				if (resHistory.code) {
					this.showToast = true
					var that = this
					let defaultTimeInterval = setInterval(() => {
						if (that.percent < 100) {
							that.percent += 10
						} else {
							clearInterval(defaultTimeInterval);
							that.percent = 0
							common.showToast('上传成功');
							that.showToast = false;
							this.historyValue = []
							this.refresh()
						}
					}, 1000);
				}
			},
			checkboxChange(e) {
				this.historyValue = e.detail.value
			},
			async checkLoop(e) {
				const res2 = await this.$get('/rope-device/searchRopeDataMsg', {
					uuid: e.uuid
				})
				if (res2.data.name) {
					this.name = res2.data.name
				}
			},
			dowload() {
				if (this.device.uuid) {
					// common.showToast('暂无最新数据');
					common.showLoading()
					this.$store.dispatch('writeBLECharacteristicValue', {
						buffer: '0x99,0x09,0x00'
					}).then(() => {
						setTimeout(() => {
							common.hideLoading();
							if (!this.duationActive) {
								common.showToast('暂无最新数据');
							}
						}, 3000)
					})
				} else {
					this.connect()
				}
			},
			disConnect() {
				uni.closeBLEConnection({
					deviceId: this.device.deviceId
				})
				this.$store.dispatch('stopBluetoothDevicesDiscovery')
				this.$store.commit('setDevice', {});
				this.$store.commit('setDevicesList', []);
				uni.removeStorageSync('device_success')
			},
			connect() {
				this.$refs.popup.close()
				this.navTo('/pages/btLink/btLink',{login:true})
			},
			async init() {
				const res = await this.$get('/user/session')
				this.userInfo = res.data
				this.$forceUpdate()
			},
			formatTime(time) {
				// 转换为式分秒
				let h = parseInt(time / 60 / 60 % 24)
				h = h < 10 ? '0' + h : h
				let m = parseInt(time / 60 % 60)
				m = m < 10 ? '0' + m : m
				let s = parseInt(time % 60)
				s = s < 10 ? '0' + s : s
				// 作为返回值返回
				if (h > 0) {
					return h + '小时' + m + '分' + s + '秒'
				}
				if (m > 0) {
					return m + '分' + s + '秒'
				}
				if (s > 0) {
					return s + '秒'
				}
			},
			formatTime2(time) {
				// 转换为时分秒
				let h = parseInt(time / 60 / 60 % 24)
				h = h < 10 ? '0' + h : h
				let m = parseInt(time / 60 % 60)
				m = m < 10 ? '0' + m : m
				let s = parseInt(time % 60)
				s = s < 10 ? '0' + s : s
				// 作为返回值返回
				if (h > 0) {
					return h + ':' + m + ':' + s
				}
				if (m > 0) {
					return m + ':' + s
				}
				if (s > 0) {
					return '00:' + s
				}
				return '00:' + '00'
			},
			async loadData(e) {
				if (this.device.uuid) {
					let param = {
						currentPage: e.num,
						pageSize: e.size,
						uuid: this.device.uuid
					}
					const res = await this.$get('/rope-device/listRopeLog', param, {}, () => {
						this.mescroll.endErr()
					});
					let curPageData = res.data.records;
					let curPageLen = curPageData.length;
					let totalSize = res.data.total;
					this.total = totalSize;
					if (e.num === 1) this.list = [];
					this.list = this.list.concat(curPageData);
					this.mescroll.endBySize(curPageLen, totalSize);
				} else {
					this.mescroll.endBySize(0, 0);
				}
			},
			async upload() {
				if (this.device.uuid) {
					let prames = [{
						num: this.uploadNumber,
						type: this.active,
						seconds: this.duration,
						ropeTime: new Date(),
						isOffline: true
					}]
					const res = await this.$post('/rope-device/upDataBatch', {
						data: JSON.stringify(prames),
						uuid: this.device.uuid
					});
					if (res.code) {
						this.showToast = true
						var that = this
						let defaultTimeInterval = setInterval(function() {
							if (that.percent < 100) {
								that.percent += 10
							} else {
								clearInterval(defaultTimeInterval)
								that.percent = 0
								common.showToast('上传成功')
								that.showToast = false
								that.uploadNumber = ''
								that.duration = ''
								that.duationActive = ''
								this.reloadList = false
								this.$nextTick(() => {
									this.reloadList = true
								})
							}
						}, 1000);
					}
				} else {
					this.connect()
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.app_h {
		width: 690rpx;
		background: #FFFFFF;
		box-shadow: 0rpx 5rpx 5rpx 0rpx rgba(0, 0, 0, 0.05);
		border-radius: 20rpx;
		margin: 0 auto;
		margin-top: 40rpx;
		padding-bottom: 27rpx;
	
		.app_h_tb {
			justify-content: space-around;
			padding-top: 27rpx;
	
			.app_h_tb_l {
				width: 310rpx;
				height: 80rpx;
				background: #FFFFFF;
				border: 1px solid #FF712D;
				border-radius: 40rpx;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FF712D;
				line-height: 80rpx;
				text-align: center;
			}
	
			.app_h_tb_r {
				width: 310rpx;
				height: 80rpx;
				background: #FF712D;
				border-radius: 40rpx;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
				line-height: 80rpx;
				text-align: center;
			}
		}
	
		.app_h_t {
			font-size: 30rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			padding: 30rpx;
		}
	
		.app_h_tt {
			width: 100%;
			height: 70rpx;
			background: rgba(255, 115, 45, 0.05);
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			justify-content: space-around;
		}
	
		.app_h_tm_m {
			justify-content: space-around;
			width: 690rpx;
			margin: 40rpx 0;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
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

	.app {
		width: 100%;
		height: 100vh;
		background: #F6F6F6;
	}

	.app_t_m_r {
		width: 160rpx;
		height: 60rpx;
		background: linear-gradient(233deg, #FFAE26, #FF652F);
		border-radius: 30rpx;
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #FFFFFF;
		text-align: center;
		line-height: 60rpx;
		margin-left: auto;
	}

	.app_t_m_l_s {
		font-size: 26rpx;
		font-family: PingFang SC;
		font-weight: 400;
		color: #333333;
		line-height: 80rpx;
		// margin-bottom: 28rpx;
	}

	.app_t {
		background-repeat: no-repeat;
		background-size: 100% 100%;
		height: 464.3rpx;
		padding: 0 30rpx;
		padding-top: 100rpx;

		.app_t_i {
			width: 60rpx;
			height: 60rpx;
			border-radius: 50%;
			margin-right: 40rpx;
			// margin-top: 10rpx;
		}

		.app_t_r {
			font-size: 44rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;
		}
	}

	.app_t_m {
		background: #FFFFFF;
		border-radius: 20rpx;
		justify-content: space-between;
		margin-top: 43rpx;
		padding: 54rpx;
	}

	.app_m_m_end {
		.app_m_m_end_t {
			font-size: 32rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #333333;
			// padding-top: 72rpx;
		}

		.app_m_m_end_m {
			font-size: 130rpx;
			font-family: Arial;
			font-weight: bold;
			color: #000000;
			margin-top: 30rpx;
			margin-bottom: 30rpx;

			text {
				font-size: 36rpx;
				font-weight: normal;
			}

			// line-height: 80rpx;
		}

		.app_m_m_end_c {
			width: 300rpx;
			height: 70rpx;
			background: #FFFFFF;
			border-radius: 35rpx;
			text-align: center;
			font-size: 32rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #333333;
			line-height: 70rpx;
			margin: 0 auto;
			margin-bottom: 78rpx;
		}

		text-align: center;
	}

	.app_m_m_end_b {
		.app_m_m_end_b_l {
			width: 190rpx;
			height: 190rpx;
			background-repeat: no-repeat;
			background-size: 100% 100%;
			font-size: 32rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #FEFEFE;
			line-height: 190rpx;
			margin: 0 auto;
			margin-left: 137rpx;
		}

		.app_m_m_end_b_r {
			width: 190rpx;
			height: 190rpx;
			background: #FFFFFF;
			border-radius: 50%;
			display: flex;
			align-items: center;
			justify-content: center;
			margin: 0 auto;
			margin-right: 137rpx;
		}
	}

	// .app_m {
	// 	margin-top: 217rpx;
	// }

	.app_m_m_end_b_l2 {
		width: 190rpx;
		height: 190rpx;
		background-repeat: no-repeat;
		background-size: 100% 100%;
		font-size: 32rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #FEFEFE;
		margin: 0 auto;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20rpx;
	}
</style>