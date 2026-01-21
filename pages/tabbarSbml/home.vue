<template>
	<view class="app">
		<view :style="'background-image: url('+ backImg +');'" class="app_t">
			<view class="app_t_t w_flex_start">
				<image v-if="headImg" class="app_t_i" :src="$cdn + headImg"></image>
				<image v-else class="app_t_i" :src="$cdn + '/static/default_avatar.png'"></image>
				<view class="app_t_r w_flex_start">
					<view v-if="1" style="margin-left: 0;" class="app_t_r_s_active">
						<!-- <text @click="uploadWind()">训练模式</text> -->
						<text>训练模式</text>
						<image :src="cdn + '/static/home-t.png'"></image>
					</view>
					<view v-else style="margin-left: 0;" class="app_t_r_s_a">
						<text>跳绳</text>
					</view>
				</view>
			</view>
			<!-- {{$store.state.isOpenBle}} -->
			<view @click="connect()" class="app_t_m w_flex_center">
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
				<view v-if="device.uuid" class="app_t_m_r">
					<image v-if="headImg" :src="$cdn + headImg"></image>
					<image v-else :src="$cdn + '/static/default_avatar.png'"></image>
					<view class="app_t_m_r_t">
						切换连接
					</view>
				</view>
				<view v-else class="app_t_m_r">
					<image v-if="headImg" :src="$cdn + headImg"></image>
					<image v-else :src="$cdn + '/static/default_avatar.png'"></image>
					<view class="app_t_m_r_t">
						未连接
					</view>
				</view>
			</view>
		</view>
		<view class="app_m">
			<view class="app_m_m">
				<!-- {{active}}
				{{sportSuccess}}
				{{startState}} -->
				<view class="app_m_t w_flex_center">
					<view @click="changeActive(0)" :class="active === 0 ? 'app_m_t_s active' : 'app_m_t_s'">
						<text>计数</text>
					</view>
					<view @click="changeActive(1)" :class="active === 1 ? 'app_m_t_s active' : 'app_m_t_s'">
						<text>计时</text>
					</view>
					<view @click="changeActive(2)" :class="active === 2 ? 'app_m_t_s active' : 'app_m_t_s'">
						<text>自由</text>
					</view>
				</view>
				<!-- 计数 -->
				<view v-show="active === 0">
					<view v-show="sportSuccess !== 0" class="app_m_m_start">
						<view class="times">
							<view class="times_m2" v-show="startState === 0">
								<view class="app_m_m_n w_flex_end">
									{{defaultRegion2 - startNumber}}<text>个</text>
								</view>
								<view class="times_log">
									<view :style="{width: startNumber/defaultRegion2*100+'%'}" class="times_log_m">
									</view>
								</view>
								<view class="times_b w_flex_center">
									<view class="times_b_l">
										目标个数：{{defaultRegion2}}
									</view>
									<view class="times_b_r">
										{{parseInt(startNumber/defaultRegion2*100)}}%
									</view>
								</view>
								<view class="times_b2 w_flex_center">
									<view class="times_b2_s">
										<view class="times_b2_s_t">
											{{formatTime2(duration)}}
										</view>
										<view class="times_b2_s_b">
											时长
										</view>
									</view>
									<view class="times_b2_s">
										<view class="times_b2_s_t">
											{{formateRate(startNumber,duration)}}
										</view>
										<view class="times_b2_s_b">
											频率(个/分)
										</view>
									</view>
								</view>
							</view>

							<view v-show="startState !== 0" @click="selectorVisible1 = true"
								class="times_m w_flex_center">
								{{defaultRegion2}}<text class="iconfont">&#xe601;</text>
							</view>
						</view>

					</view>
					<view v-show="sportSuccess === 0" class="app_m_m_end">
						<view class="free">
							<view class="app_m_m_n">
								<view class="app_m_m_n_t w_flex_end">{{duration}}<text>秒</text></view>
							</view>
						</view>
					</view>
					<view class="line w_flex_center">
						<view class="line_left block"></view>
						<view class="line_center"></view>
						<view class="line_right block"></view>
					</view>
					<view v-show="sportSuccess !== 0" class="app_m_m_b w_flex_center">
						<view v-show="startState === 0" @click="stop(true)" class="app_m_m_b_big stop">
							结束
						</view>
						<view v-show="startState !== 0" @click="start()" class="app_m_m_b_big">
							开始
						</view>
					</view>
					<view v-show="sportSuccess === 0" class="app_m_m_end_b w_flex_center">
						<view @click="restart()" class="app_m_m_end_b_r">
							重新开始
						</view>
					</view>
					<view v-show="sportSuccess === 0" class="app_m_m_end_b2 w_flex_center">
						<view class="app_m_m_end_b2_s">
							目标个数:{{defaultRegion2}}个
						</view>
						<view class="lines"></view>
						<view class="app_m_m_end_b2_s">
							实际完成:{{uploadNumber}}个
						</view>
					</view>
				</view>
				<!-- 计时 -->
				<view v-show="active === 1">
					<view v-show="sportSuccess !== 1" class="app_m_m_start">
						<view class="times">
							<view class="times_m2" v-show="startState === 1">
								<view class="app_m_m_n w_flex_center">
									{{formatTime2(timeStop - duration)}}
								</view>

								<view class="times_log">
									<view :style="{width: formatSchedule(timeStop,duration)+'%'}" class="times_log_m">
									</view>
								</view>
								<view class="times_b w_flex_center">
									<view class="times_b_l">
										{{formatTime2(timeStop)}}
									</view>
									<view class="times_b_r">
										{{formatSchedule(timeStop,duration)}}%
									</view>
								</view>
								<view class="times_b2 w_flex_center">
									<view class="times_b2_s">
										<view class="times_b2_s_t">
											{{startNumber}}
										</view>
										<view class="times_b2_s_b">
											个数
										</view>
									</view>
									<view class="times_b2_s">
										<view class="times_b2_s_t">
											{{formateRate(startNumber,duration)}}
										</view>
										<view class="times_b2_s_b">
											频率(个/分)
										</view>
									</view>
								</view>
							</view>

							<view v-show="startState !== 1" @click="linkageVisible1 = true"
								class="times_m w_flex_center">
								{{timeString}}<text class="iconfont">&#xe601;</text>
							</view>
						</view>

					</view>
					<view v-show="sportSuccess === 1" class="app_m_m_end">
						<view class="free">
							<view class="app_m_m_n">
								<view class="app_m_m_n_t w_flex_end">{{uploadNumber}}<text>个</text></view>
							</view>
						</view>
					</view>
					<view class="line w_flex_center">
						<view class="line_left block"></view>
						<view class="line_center"></view>
						<view class="line_right block"></view>
					</view>
					<view v-show="sportSuccess !== 1" class="app_m_m_b w_flex_center">
						<view v-show="startState === 1" @click="stop(true)" class="app_m_m_b_big stop">
							结束
						</view>
						<view v-show="startState !== 1" @click="start()" class="app_m_m_b_big">
							开始
						</view>
					</view>
					<view v-show="sportSuccess === 1" class="app_m_m_end_b w_flex_center">
						<view @click="restart()" class="app_m_m_end_b_r">
							重新开始
						</view>
					</view>
					<view v-show="sportSuccess === 1" class="app_m_m_end_b2 w_flex_center">
						<view class="app_m_m_end_b2_s">
							目标时长:{{formatTime2(timeStop)}}
						</view>
						<view class="lines"></view>
						<view class="app_m_m_end_b2_s">
							使用时长:{{formatTime2(duration)}}
						</view>
					</view>
				</view>
				<!-- 自由跳 -->
				<view v-show="active === 2">
					<view v-show="sportSuccess !== 2" class="app_m_m_start">
						<view class="free">
							<view v-show="startState === 2" class="app_m_m_n">
								<view class="app_m_m_n_t w_flex_end">{{startNumber}}<text>个</text></view>
								<view class="app_m_m_n_b">
									用时:{{formatTime(duration)}} 频率:{{formateRate(startNumber,duration)}}个/分
								</view>
							</view>
							<view v-show="startState !== 2" style="text-align: center;">
								<image :src="cdn + '/static/free.png'"></image>
								<text>自由训练</text>
							</view>
						</view>
					</view>
					<view v-show="sportSuccess === 2" class="app_m_m_end">
						<view class="free">
							<view class="app_m_m_n">
								<view class="app_m_m_n_t w_flex_end">{{uploadNumber}}<text>个</text></view>
								<view class="app_m_m_n_b">
									用时:{{formatTime(duration)}} 频率:{{formateRate(uploadNumber,duration)}}个/分
								</view>
							</view>
						</view>
					</view>
					<view class="line w_flex_center">
						<view class="line_left block"></view>
						<view class="line_center"></view>
						<view class="line_right block"></view>
					</view>
					<view v-show="sportSuccess === 2" class="app_m_m_end_b w_flex_center">
						<view @click="restart()" class="app_m_m_end_b_r">
							重新开始
						</view>
					</view>
					<view v-show="sportSuccess !== 2" class="app_m_m_b w_flex_center">
						<view v-show="startState !== 2" @click="start()" class="app_m_m_b_big">
							开始
						</view>
					</view>

				</view>

			</view>

			<view @click="handleRanking()" class="app_m_m_l w_flex_center">
				<view class="app_m_m_l_l w_flex_center">
					<text class="iconfont">&#xe606;</text>
					排行榜单
				</view>
				<!-- <view class="app_m_m_l_r w_flex_center">
					当前排名：NO.9999+
					<text class="iconfont">&#xe601;</text>
				</view> -->
			</view>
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
					<mescroll-uni height="64%" ref="mescrollRef" @init="mescrollInit" @down="downCallback"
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
								</view>
							</label>
						</checkbox-group>
					</mescroll-uni>
				</view>
				<view class="app_h_tb w_flex_center">
					<view style="width: 90%;" @click="uploadWind()" class="app_h_tb_l">上传数据</view>
					<!-- <view @click="delHistoryData()" class="app_h_tb_r">删除数据</view> -->
				</view>
			</view>
		</view>
		<w-picker :visible.sync="linkageVisible1" mode="linkage" :value="defaultRegion1" :options="options1" :level="2"
			default-type="id" @confirm="onConfirmTime($event)" :default-props="defaultProps1" ref="linkage">
			<view class="picker">目标时长</view>
			<view class="minute">分</view>
			<view class="seconds">秒</view>
		</w-picker>
		<w-picker :visible.sync="selectorVisible1" mode="selector" @confirm="onConfirmNumber($event)"
			:value="defaultRegion2" default-type="name" :options="options2" ref="selector"></w-picker>
		<uni-popup style="z-index: 999;" ref="popup" type="center">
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
		<uni-popup style="z-index: 999;" ref="up_popup" type="center">
			<view class="up_pop">
				<view class="up_pop_t">
					提交选择
				</view>
				<button @click="upHomeWork()" class="up_pop_m1" type="default">
					提交作业
				</button>
				<button @click="upHistoryData()" class="up_pop_m2" type="default">
					提交云端
				</button>
			</view>
		</uni-popup>
		<view v-if="showToast" class="ud_u">
			<image :src="$cdn + '/static/up-back.png'"></image>
			<view class="ud_u_l">
				<view :style="'width:' + percent + '%'" class="ud_u_l_m">
					<image :src="$cdn + '/static/percen.png'"></image>
				</view>
			</view>
			<view class="ud_u_b">
				数据上传中，请稍后
			</view>
		</view>
		<view v-if="countdownWind" class="ud_countdown">
			<view class="ud_countdown_t">
				<view class="ud_countdown_t_t">
					跳绳提示
				</view>
				<view class="ud_countdown_t_b">
					请保持屏幕常亮，不要进入到后台模式，否则APP会自动断开连接
				</view>
			</view>
			<view class="ud_countdown_m">{{ countdown }}</view>
			<view class="ud_countdown_b">倒计时</view>
		</view>
	</view>
</template>

<script>
	import common from '@/static/js/common.js';
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import {
		mapState
	} from 'vuex'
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
				list: [],
				cdn: this.$cdn,
				selectorVisible1: false,
				linkageVisible1: false,
				defaultRegion1: [],
				defaultRegion2: '100',
				defaultProps1: {
					label: "name",
					value: "id",
					children: "children"
				},
				options1: [],
				options2: [{
					"label": 50,
					"value": 50
				}, {
					"label": 100,
					"value": 100
				}, {
					"label": 150,
					"value": 150
				}, {
					"label": 200,
					"value": 200
				}, {
					"label": 250,
					"value": 250
				}, {
					"label": 300,
					"value": 300
				}, ],
				backImg: this.$cdn + '/static/home-top.png',
				bigBtn: this.$cdn + '/static/big-button.png',
				active: 2,
				sportSuccess: false,
				eigenvalue: '',
				device: '',
				timeString: '01:00',
				timeStop: 60,
				startState: false,
				startNumber: 0,
				uploadNumber: 0,
				eltype: '',
				duration: 0,
				durationInterval: null,
				percent: 0,
				showToast: false,
				name: null,
				countdown: 5,
				countdownWind: false,
				headImg: '',
				connectSearchType: false,
				historyValue: [],
				canChange: true,
			}
		},
		computed: {
			...mapState(['userInfo'])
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
			},
			'$store.state.roupeStateValue': {
				immediate: true,
				deep: true,
				handler(e) {
					if (e.length > 0) {
						this.changeRoupeStateValue(e)
					}
				}
			},
			'$store.state.device': {
				immediate: true,
				deep: true,
				handler(e) {
					this.device = e
					if (e.uuid) {
						this.checkLoop(e)
						this.refresh()
						this.connectSearchType = false
					} else {
						this.active = 2
						this.sportSuccess = false
						this.startState = false
						clearInterval(this.durationInterval);
						this.durationInterval = null
						this.duration = 0
						this.startNumber = 0
					}
				}
			},
			'$store.state.isOpenBle': {
				immediate: true,
				deep: true,
				handler(e) {
					if (e) {
						this.autoConnect(5)
					}
				}
			},
			'$store.state.eigenState': {
				immediate: true,
				deep: true,
				handler(e) {
					this.refresh()
				}
			},
			'$store.state.autoRoupeStateValue': {
				immediate: true,
				deep: true,
				handler(e) {
					if (e.length > 0) {
						this.changeAutoRoupeStateValue(e)
					}
				}
			},
			'$store.state.appState': {
				immediate: true,
				deep: true,
				handler(e) {
					if (!e) {
						this.stop(true)
					} else {
						this.autoConnect(6)
					}
				}
			}
		},
		created() {
			this.fromatTime()
		},
		onUnload() {
			this.$store.dispatch('stopBluetoothDevicesDiscovery')
		},
		onShow() {
			this.$store.commit('openBluetoothAdapter')
			this.autoConnect(1);
			uni.onBluetoothAdapterStateChange(res => {
				console.log(res);
				this.$store.commit('openBluetoothAdapter')
				if (!res.available) {
					this.$util.debounce(async () => {
						this.$store.commit('setDevice', {});
						this.disConnect()
						this.list = []
						this.mescroll.endBySize(0, 0)
						this.$store.commit('setRoupeActCode', '');
						this.$store.commit('setConnectSuccess', false);
						this.$store.dispatch('stopBluetoothDevicesDiscovery')
						this.autoConnect(3) //安卓监听有问题必须在关闭蓝牙后开启调用
					}, 500)
				}
			});
			uni.onBLEConnectionStateChange(res => {
				// 该方法回调中可以用于处理连接意外断开等异常情况
				if (!res.connected) {
					// 断开有可能发送多次结束，防抖
					this.$util.debounce(async () => {
						this.$store.commit('setDevice', {});
						this.disConnect()
						this.list = []
						this.mescroll.endBySize(0, 0)
						this.$store.commit('setRoupeActCode', '');
						this.$store.commit('setConnectSuccess', false);
						this.$store.dispatch('stopBluetoothDevicesDiscovery')
						this.autoConnect(4)
					}, 500)
				}
			});
			if (this.$util.isEmpty(this.userInfo.name)) {
				this.list = []
			}
			if (this.device.uuid) {
				this.checkLoop(this.device)
			}
			this.refresh()
		},
		methods: {
			refresh() {
				this.mescroll && this.mescroll.resetUpScroll(false)
			},
			uploadWind() {
				if (!this.historyValue.length) {
					common.showToast("请至少上传一条数据")
					return
				}
				if(this.historyValue.length === 1){
					this.$refs.up_popup.open()
				}else{
					this.upHistoryData()
				}
			},
			upHomeWork() {
				uni.setStorageSync('historyValue', this.historyValue[0])
				this.$refs.up_popup.close()
				this.navTo('/pages/homeWork/homeWorkUp')
			},
			async upHistoryData() {
				// 上传历史数据需要给状态，已上传未上传，不能直接删除数据
				this.showToast = true
				var that = this
				let defaultTimeInterval = setInterval(async () => {
					if (that.percent < 100) {
						that.percent += 10
					} else {
						let resHistory = await this.$post('/rope-device/saveDataBatch', {
							ids: JSON.stringify(this.historyValue)
						})
						clearInterval(defaultTimeInterval);
						that.percent = 0
						common.showToast('上传成功');
						this.$refs.up_popup.close()
						that.showToast = false;
						this.historyValue = []
						this.refresh()
					}
				}, 1000);
			},
			delHistoryData() {

			},
			async changeAutoRoupeStateValue(value) {
				// this.duration = 0
				// this.startNumber = 0
				let numbers = value.slice(10, 14)
				let times = value.slice(14, 18)
				let prames = [{
					num: parseInt(numbers, 16),
					type: 2,
					seconds: parseInt(times, 16) - 2,
					ropeTime: new Date(),
					isOffline: false
				}]
				const res = await this.$post('/rope-device/upDataBatch', {
					data: JSON.stringify(prames),
					uuid: this.device.uuid
				});
				this.refresh()
			},
			changeRoupeStateValue(value) {
				console.log('重新填充跳绳状态', value);
				let types = value.slice(6, 8)
				let setNumber = value.slice(8, 12)
				let numbers = value.slice(12, 16)
				let times = value.slice(16, 20)
				this.startNumber = parseInt(numbers, 16)
				this.duration = parseInt(times, 16)
				if (types == '00') {
					this.active = 2
					if (parseInt(numbers, 16) !== 0) {
						this.startState = 2
					}
				}
				if (types == '01') {
					this.active = 1
					if (parseInt(times, 16) !== 0) {
						this.startState = 1
						if (times === setNumber) {
							this.sportSuccess = 1
							this.duration = parseInt(times, 16)
							this.uploadNumber = parseInt(numbers, 16)
						} else {
							this.durationInterval = setInterval(() => {
								this.duration += 1
								if (this.startState === 1) {
									if (this.timeStop - this.duration === 0) {
										this.stop(true)
									}
								}
							}, 1000);
						}
					}
					this.timeStop = parseInt(setNumber, 16)
					this.timeString = this.formatTime2(parseInt(setNumber, 16))
				}
				if (types == '02') {
					this.active = 0
					if (parseInt(times, 16) !== 0) {
						this.startState = 0
						if (numbers === setNumber) {
							this.sportSuccess = 0
							this.uploadNumber = parseInt(numbers, 16)
						} else {
							this.durationInterval = setInterval(() => {
								this.duration += 1
							}, 1000);
						}
					}
					this.defaultRegion2 = parseInt(setNumber, 16).toString()
				}
				this.$forceUpdate()
				this.$store.commit('setRoupeStateValue', "");
			},
			checkboxChange(e) {
				this.historyValue = e.detail.value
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
			async handleTest() {
				// this.navTo('/pages/test/socket')
				let ddd = await this.$post('/rope-connect/unlockConnect', {
					uuid: '41:42:8C:3C:92:1A'
				});
				// console.log(ddd,this.$store.state.device.uuid);
				this.$util.msg("断开他人连接成功")
			},
			autoConnect(id) {
				// 延时一秒防止用户快速切后台切回来
				setTimeout(async () => {
					if (uni.getStorageSync('device_success') && this.$store.state.device.deviceId ==
						undefined && this.$store.state.isOpenBle && !this.connectSearchType) {
						if (this.systemInfo.platform && this.systemInfo.platform.toLowerCase() === "android") {
							await uni.closeBluetoothAdapter()
							await uni.openBluetoothAdapter()
						}
						await this.$store.dispatch('startBluetoothDevicesDiscovery')

						let deviceSuccess = JSON.parse(uni.getStorageSync('device_success'))
						const interval = setInterval(() => {
							this.connectSearchType = true
							if (this.$store.state.connectSuccess) {
								this.connectSearchType = false
								this.refresh();
								clearInterval(interval)
							}
							if (uni.getStorageSync('device_success') && !this.$store.state.device
								.deviceId && this.$store.state.isOpenBle) {
								this.$util.debounce(async () => {
									// console.log(deviceSuccess.deviceId);
									if (this.systemInfo.platform && this.systemInfo
										.platform.toLowerCase() !== "android") {
										if (this.$store.state.autoList.length) {
											console.log(this.$store.state.autoList,
												"IOSautoList");
											this.$store.state.autoList.forEach((
												element) => {
												if (element.buffer ===
													deviceSuccess.uuid) {
													deviceSuccess.deviceId =
														element.deviceId
												}
											})
										}
									}
									console.log('正在自动连接', deviceSuccess);
									this.$store.dispatch('connect', deviceSuccess).then(
										res => {
											console.log('首页自动连接成功', interval);
											// clearInterval(interval)
										}).catch(err => {
										// console.log(err);
										if (err.errMsg.indexOf(
												'already connect') !== -1) {
											clearInterval(interval)
										}
									});
								}, 500)
							}
						}, 3000)
					}
				}, 1000)
			},
			formatSchedule(allNumber, scheduleNumber) {
				return parseInt(scheduleNumber / allNumber * 100)
			},
			formateRate(number, second) {
				if (second) {
					return parseInt(number / second * 60)
				} else {
					return 0
				}
			},
			handleRanking() {
				if (this.device.uuid) {
					this.navTo('/pages/ranking/ranking')
				} else {
					this.$refs.popup.open()
				}
			},
			async checkLoop(e) {
				const res2 = await this.$get('/rope-device/searchRopeActiveCode', {
					uuid: e.uuid
				}, {
					notToast: true
				})
				if (res2.code === -1) {
					common.showToast(res2.msg)
					this.disConnect()
					this.$store.dispatch('stopBluetoothDevicesDiscovery')
					uni.removeStorageSync('device_success')
				} else {
					this.name = res2.data.name
					this.headImg = res2.data.headImg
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
			formatTime(time) {
				// 转换为时分秒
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
				return 0
			},
			handleDisConnect() {
				this.disConnect()
				this.$store.dispatch('stopBluetoothDevicesDiscovery')
				uni.removeStorageSync('device_success')
			},
			async disConnect() {
				this.active = 2
				this.sportSuccess = false
				this.startState = false
				clearInterval(this.durationInterval);
				this.durationInterval = null
				this.duration = 0
				this.startNumber = 0
				uni.closeBLEConnection({
					deviceId: this.device.deviceId
				})
				const res66 = await this.$post('/rope-connect/disconnect', {
					uuid: this.device.uuid
				})
				this.$store.commit('setDevice', {});
				this.$store.commit('setDevicesList', []);
			},
			connect() {
				this.$refs.popup.close()
				this.$store.dispatch('stopBluetoothDevicesDiscovery')
				this.navTo('/pages/btLink/btLink', {
					login: true
				})
			},
			changeActive(value) {
				if (this.canChange) {
					this.active = value
				}
			},
			changeEigenValue(e) {
				this.eigenvalue = e
				if (e.slice(0, 4) === '770b' && this.countdown === 5) {
					// 计时 计数数量
					let numbers = e.slice(8, 12)
					let addNumber = parseInt(numbers, 16)
					this.startNumber = addNumber
					if (this.startState === 0) {
						if (this.defaultRegion2 - this.startNumber === 0) {
							this.stop(true)
						}
					}
				}
				// 770f为自由跳数量，后续需要单独存储记录
				if (e.slice(0, 4) === '770f') {
					//自由跳数量
					let numbers = e.slice(10, 14)
					let times = e.slice(14, 18)
					let addNumber = parseInt(numbers, 16)
					let addTime = parseInt(times, 16)
					if (this.active === 2) {
						this.startNumber = addNumber
						this.duration = addTime === 0 ? 1 : addTime
					}
				}
			},
			async reset() {
				// 复原
				clearInterval(this.durationInterval);
				this.durationInterval = null
				this.uploadNumber = this.startNumber
				if (this.uploadNumber * 1 > 0 && (this.startState * 1 === 0 || this.startState * 1 === 1 ) && this.sportSuccess === false) {
					let prames = [{
						num: this.uploadNumber,
						type: this.startState,
						seconds: this.duration,
						ropeTime: new Date(),
						isOffline: false
					}]
					const res = await this.$post('/rope-device/upDataBatch', {
						data: JSON.stringify(prames),
						uuid: this.device.uuid
					});
					this.duration = 0
					this.startNumber = 0
					this.refresh()
				} else {
					this.duration = 0
					this.startNumber = 0
				}
			},
			realstart() {
				this.reset()
				var that = this
				let buffer = ''
				let buffer2 = ''

				if (this.active === 2) {
					that.startState = this.active
					that.sportSuccess = false
					buffer = '0x99,0x0E,0x00',
						buffer2 = '0x99,0x04,0x03,0x00,' + that.$util.formateCode(2, 0)
					// 连续发送需要延时
					setTimeout(() => {
						// 设置跳绳模式
						that.$store.dispatch('writeBLECharacteristicValue', {
							buffer: buffer2
						})
					}, 300)
					setTimeout(() => {
						// 开始跳绳模式
						that.$store.dispatch('writeBLECharacteristicValue', {
							buffer: buffer
						})
						that.startNumber = 0
						setTimeout(() => {
							this.canChange = true
						}, 2000)
					}, 500)

				} else {
					this.countdownWind = true
					let times = setInterval(() => {
						that.countdown -= 1
						if (that.countdown === 0) {
							// that.startState = true
							that.countdown = 5
							that.countdownWind = false
							clearInterval(times);
							setTimeout(() => {
								this.canChange = true
							}, 2000)
							if (this.$store.state.appState && this.$store.state.device.uuid) {
								if (that.active === 0) {
									buffer = '0x99,0x06,0x00',
										buffer2 = '0x99,0x04,0x03,0x02,' + that.$util.formateCode(2, Number(that
											.defaultRegion2))
								}
								if (that.active === 1) {
									buffer = '0x99,0x05,0x00',
										buffer2 = '0x99,0x04,0x03,0x01,' + that.$util.formateCode(2, Number(that
											.timeStop))
								}
								// 连续发送需要延时
								setTimeout(() => {
									// 设置跳绳模式
									that.$store.dispatch('writeBLECharacteristicValue', {
										buffer: buffer2
									})
								}, 300)
								setTimeout(() => {
									// 开始跳绳模式
									that.$store.dispatch('writeBLECharacteristicValue', {
										buffer: buffer
									})
									that.startNumber = 0
									setTimeout(() => {
										that.startState = this.active
										that.sportSuccess = false
									}, 300)
								}, 500)
								that.durationInterval = setInterval(() => {
									that.duration += 1
									if (this.startState === 1) {
										if (that.timeStop - that.duration === 0 && this.countdown === 5) {
											that.stop(true)
										}
									}
								}, 1000);
							}
						}
					}, 1000);
				}
			},
			start() {
				// var that = this
				this.canChange = false
				if (this.$store.state.isOpenBle && this.$store.state.device.uuid) {
					this.realstart()
				} else {
					this.$refs.popup.open()
					this.canChange = true
				}
			},
			async stop(type) {
				//type 为true手动结束，需要发送清零
				this.uploadNumber = this.startNumber
				// this.startState = false
				this.startNumber = 0
				this.sportSuccess = this.startState
				clearInterval(this.durationInterval);
				this.durationInterval = null
				if (type) {
					let buffer = ''
					if (this.active === 0) {
						buffer = '0x99,0x08,0x02'
					}
					if (this.active === 1) {
						buffer = '0x99,0x08,0x01'
					}
					if (this.active === 2) {
						buffer = '0x99,0x08,0x00'
					}
					await this.$store.dispatch('writeBLECharacteristicValue', {
						buffer: buffer
					})
				}

				if (this.uploadNumber > 0) {
					let prames = [{
						num: this.uploadNumber,
						type: this.startState,
						seconds: this.duration,
						ropeTime: new Date(),
						isOffline: false
					}]
					const res = await this.$post('/rope-device/upDataBatch', {
						data: JSON.stringify(prames),
						uuid: this.device.uuid
					});
					this.refresh()
					console.log(res, '上传成功');
				}
			},
			restart() {
				this.startNumber = 0
				this.sportSuccess = false
				this.startState = false
				this.uploadNumber = 0
				this.duration = 0
				clearInterval(this.durationInterval);
				this.durationInterval = null
			},
			onConfirmTime(event) {
				let string1 = String(event.value[0]).length === 1 ? '0' + event.value[0] : event.value[0]
				let string2 = '00'
				if (event.value[1]) {
					string2 = String(event.value[1]).length === 1 ? '0' + event.value[1] : event.value[1]
				}
				this.timeString = string1 + ":" + string2
				this.timeStop = parseInt(event.value[0]) * 60 + (event.value[1] ? parseInt(event.value[1]) : 0)
			},
			onConfirmNumber(event) {
				this.defaultRegion2 = String(event.result)
			},
			fromatTime() {
				for (var i = 0; i < 31; i++) {
					this.options1.push({
						name: String(i).length === 1 ? '0' + i : i,
						id: i,
						children: []
					})
					for (var p = 0; p < 60; p++) {
						this.options1[i].children.push({
							name: String(p).length === 1 ? '0' + p : p,
							id: p
						})
					}
				}
				this.options1.shift()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.up_pop {
		width: 580rpx;
		height: 500rpx;
		background: #FFFFFF;
		border-radius: 30rpx;
		text-align: center;

		.up_pop_t {
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #333333;
			// line-height: 56rpx;
			padding-top: 62rpx;
			margin-bottom: 34rpx;
			// margin-top: 62rpx;
		}

		.up_pop_m1 {
			width: 466rpx;
			height: 115rpx;
			background: #FF6E2E;
			border: 2px solid #FF6E2E;
			border-radius: 20rpx;
			font-size: 32rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #FFFFFF;
			line-height: 115rpx;
			margin: 0 auto;
			margin-bottom: 32rpx;
		}

		.up_pop_m2 {
			width: 466rpx;
			height: 115rpx;
			border: 2px solid #E2E2E2;
			background: #FFFFFF;
			border-radius: 20rpx;
			font-size: 32rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #969696;
			line-height: 115rpx;
			margin: 0 auto;
			margin-bottom: 50rpx;
		}

		.up_pop_b {
			width: 466rpx;
			justify-content: space-between;
			margin: 0 auto;

			.up_pop_b_l {
				width: 220rpx;
				height: 80rpx;
				background: rgba(150, 150, 150, 0.1);
				border-radius: 40rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #969696;
				line-height: 80rpx;
			}

			.up_pop_b_r {
				width: 220rpx;
				height: 80rpx;
				background: #FF712D;
				border-radius: 40rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #FFFEFE;
				line-height: 80rpx;
			}
		}
	}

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

	.ud_countdown {
		width: 100vw;
		height: 100vh;
		position: fixed;
		top: 0;
		right: 0;
		left: 0;
		bottom: 0;
		margin: auto;
		background: rgba(0, 0, 0, 0.9);
		z-index: 999;
		text-align: center;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;

		.ud_countdown_t {
			.ud_countdown_t_t {
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
				margin-bottom: 33rpx;
			}

			.ud_countdown_t_b {
				font-size: 26rpx;
				font-family: Adobe Heiti Std;
				font-weight: normal;
				color: #FFFFFF;
				line-height: 48rpx;
				margin-bottom: 168rpx;
				width: 448rpx;
			}
		}

		.ud_countdown_m {
			font-size: 700rpx;
			font-family: Arial;
			font-weight: bold;
			color: #FFFFFF;
			width: 334rpx;
			height: 513rpx;
			line-height: 513rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			margin-bottom: 50rpx;
		}

		.ud_countdown_b {
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #FFFFFF;
			margin-top: 100rpx;
		}
	}

	.app_m_m_end_b2 {
		border-top: 1px solid #E1E1E1;

		.app_m_m_end_b2_s {
			font-size: 26rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #333333;
			min-width: 345rpx;
			text-align: center;
			// line-height: 48rpx;
		}

		.lines {
			width: 1rpx;
			height: 82rpx;
			background: #E1E1E1;
		}
	}

	.times {
		padding: 0 95rpx;

		// padding-top: 60rpx;
		// padding-bottom: 56rpx;
		.times_m {
			font-size: 130rpx;
			font-family: Arial;
			font-weight: bold;
			color: #000000;
			line-height: 96rpx;
			padding-top: 104rpx;
			padding-bottom: 120rpx;
			justify-content: center;
		}

		.times_m2 {
			padding-top: 60rpx;
			padding-bottom: 56rpx;
		}

		.app_m_m_n {
			font-size: 100rpx;
			font-family: Arial;
			font-weight: bold;
			color: #000000;
			line-height: 74rpx;
			margin-bottom: 30rpx;

			text {
				font-size: 36rpx;
			}
		}

		.times_log {
			width: 500rpx;
			height: 17rpx;
			background: #FFFFFF;
			border: 1px solid #FFAE26;
			border-radius: 8rpx;
			margin-bottom: 17rpx;

			.times_log_m {
				width: 10%;
				height: 100%;
				background: #FFAE26;
				// border: 1px solid #FFAE26;
				border-radius: 8rpx;
			}
		}

		.times_b {
			justify-content: space-between;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;

			// line-height: 80rpx;
		}

		.times_b2 {
			margin-top: 40rpx;
			// width: 100%;
			justify-content: space-between;

			.times_b2_s_t {
				font-size: 40rpx;
				font-family: Arial;
				font-weight: bold;
				color: #000000;
				// line-height: 80rpx;
			}

			.times_b2_s_b {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
			}
		}
	}

	.app_m_m_l {
		background: #FFFFFF;
		box-shadow: 5rpx 5rpx 5rpx 5rpx rgba(0, 0, 0, 0.05);
		border-radius: 10rpx;
		padding: 17rpx 0;
		padding-left: 23rpx;
		padding-right: 31rpx;
		justify-content: space-between;
		margin: 0 30rpx;
		margin-top: 45rpx;
		margin-bottom: 20rpx;

		.app_m_m_l_l {
			font-size: 28rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;

			.iconfont {
				width: 56rpx;
				height: 56rpx;
				font-size: 56rpx;
				margin-right: 18rpx;
				color: rgb(14, 134, 235);
			}
		}

		.app_m_m_l_r {
			font-size: 26rpx;
			font-family: PingFang SC;
			font-weight: 400;
			color: #333333;

			.iconfont {
				font-size: 13rpx;
			}
		}
	}

	.app_t_m_l_s {
		font-size: 26rpx;
		font-family: PingFang SC;
		font-weight: 400;
		color: #333333;
		line-height: 80rpx;
		// margin-bottom: 28rpx;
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

	.seconds {
		position: absolute;
		left: 550rpx;
		right: 0;
		top: 570rpx;
		bottom: 0;
		margin: auto;
		width: 26rpx;
		height: 26rpx;
		font-size: 28rpx;
		font-family: PingFang SC;
		font-weight: 400;
		color: #969696;
	}

	.minute {
		position: absolute;
		left: 0;
		right: 224rpx;
		top: 570rpx;
		bottom: 0;
		margin: auto;
		width: 26rpx;
		height: 26rpx;
		font-size: 28rpx;
		font-family: PingFang SC;
		font-weight: 400;
		color: #969696;
		// line-height: 80rpx;
	}

	.picker {
		font-size: 28rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #000000;
		// line-height: 80rpx;
	}

	.app_m_m_end_b {
		text-align: center;
		padding-top: 95rpx;
		padding-bottom: 95rpx;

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
			border: 6px solid linear-gradient(233deg, #FFAE26, #FF652F);
			background: linear-gradient(233deg, #FFAE26, #FF652F);
			border-radius: 50%;
		}

		.app_m_m_end_b_r {
			width: 190rpx;
			height: 190rpx;
			background: #FFFFFF;
			border-radius: 50%;
			line-height: 190rpx;
			margin: 0 auto;
			// margin-right: 137rpx;
			border: 1px solid #dddddd;
		}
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

	.free {
		display: flex;
		flex-direction: column;
		justify-content: flex-start;
		align-items: center;
		margin-bottom: 56rpx;
		margin-top: 87rpx;

		image {
			width: 286rpx;
			height: 93rpx;
			margin-bottom: 44rpx;
		}

		text {
			font-size: 32rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #333333;
			// line-height: 80rpx;
		}

		.app_m_m_n_t {
			justify-content: center;
			font-size: 130rpx;
			font-family: Arial;
			font-weight: bold;
			color: #000000;
			line-height: 80rpx;
			margin-bottom: 57rpx;
		}

		.app_m_m_n_b {
			font-size: 32rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #333333;
			// line-height: 80rpx;
		}
	}

	.app_m {

		// margin-top: 28rpx;
		.line {
			width: 100%;
			position: relative;

			.line_center {
				width: 100%;
				height: 1rpx;
				// border: 1px solid #E1E1E1;
				background: #E1E1E1;
			}

			.block {
				width: 40rpx;
				height: 40rpx;
				background: #F6F6F6;
				border-radius: 50%;
				position: absolute;
				top: 0;
				bottom: 0;
				margin: auto;
			}

			.line_left {
				left: -20rpx;
			}

			.line_right {
				right: -20rpx;
			}
		}

		.app_m_m {
			background: #FFFFFF;
			margin: 0 30rpx;
			border-radius: 20rpx;
			padding-top: 25rpx;
			// padding-bottom: 50rpx;

			// margin-top: 150rpx;
			.app_m_m_start {
				// padding-top: 87rpx;
				// height: 375rpx;

			}

			.app_m_m_end {
				// margin-top: 50rpx;
			}


			.app_m_m_b {
				// margin-top: 100rpx;
				// height: 300rpx;

				.app_m_m_b_small {
					width: 100rpx;
					height: 100rpx;
					background: #FFFFFF;
					border-radius: 50%;
					text-align: center;
					line-height: 100rpx;
					font-size: 26rpx;
					font-family: PingFang SC;
					font-weight: bold;
					color: #000000;
					margin: 0 auto;
					// line-height: 80rpx;
				}

				.app_m_m_b_big {
					background-repeat: no-repeat;
					background-size: 100% 100%;
					width: 190rpx;
					height: 190rpx;
					font-size: 40rpx;
					font-family: PingFang SC;
					font-weight: bold;
					color: #FEFEFE;
					line-height: 190rpx;
					text-align: center;
					margin: 0 auto;
					margin-top: 95rpx;
					margin-bottom: 95rpx;
					border: 6px solid linear-gradient(233deg, #FFAE26, #FF652F);
					background: linear-gradient(233deg, #FFAE26, #FF652F);
					border-radius: 50%;
				}

				.stop {
					// background: #9f9f9f;

					width: 190rpx;
					height: 190rpx;

				}
			}

			// .app_m_m_n {
			// 	font-size: 130rpx;
			// 	font-family: Arial;
			// 	font-weight: bold;
			// 	color: #000000;
			// 	line-height: 80rpx;
			// 	margin-right: 23rpx;
			// 	justify-content: center;
			// 	.app_m_m_n_b{
			// 		font-size: 32rpx;
			// 		font-family: PingFang SC;
			// 		font-weight: bold;
			// 		color: #333333;
			// 		line-height: 80rpx;
			// 	}
			// 	.app_m_m_n_t{
			// 		justify-content: center;
			// 		margin-bottom: 57rpx;
			// 	}
			// }

			.app_m_m_e {
				justify-content: center;
				width: 240rpx;
				height: 70rpx;
				background: #FFFFFF;
				border-radius: 35rpx;
				margin: 0 auto;
				font-size: 26rpx;
				font-family: PingFang SC;
				font-weight: 400;
				color: #000000;
				line-height: 80rpx;
				margin-top: 38rpx;

				text {
					font-size: 30rpx;
				}
			}
		}

		.app_m_t {
			width: 500rpx;
			height: 80rpx;
			background: #FFFFFF;
			border-radius: 35rpx;
			justify-content: space-around;
			margin: 0 auto;
			border: 1px solid #E1E1E1;

			.app_m_t_s {
				width: 150rpx;
				height: 60rpx;
				border-radius: 30rpx;
				font-size: 26rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #333333;
				line-height: 60rpx;
				text-align: center;
			}

			.active {
				background: #F7E8E3;

				text {
					background: linear-gradient(233deg, #FFAE26 0%, #FF652F 100%);
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
				}
			}
		}
	}

	page {
		background-color: #F6F6F6;
	}

	.app {
		background-color: #F6F6F6;
		min-height: 100vh;
		padding-bottom: 40rpx;
	}

	.app_t_m {
		background: #FFFFFF;
		border-radius: 20rpx;
		justify-content: space-between;
		// padding: 35rpx;
		margin-top: 27rpx;
		padding: 0 35rpx;
		padding-top: 55rpx;
		padding-bottom: 37rpx;

		.app_t_m_l_n {
			font-size: 80rpx;
			font-family: Arial;
			font-weight: bold;
			color: #000000;
			line-height: 80rpx;
		}

		.app_t_m_l_b {
			font-size: 26rpx;
			font-family: PingFang SC;
			font-weight: 400;
			color: #333333;
			line-height: 80rpx;
		}

		.app_t_m_r {
			position: relative;
			margin-left: auto;

			image {
				width: 120rpx;
				height: 120rpx;
				border-radius: 50%;
			}

			.app_t_m_r_t {
				background: #0E86EB;
				border-radius: 24rpx;
				font-size: 24rpx;
				transform: scale(0.8);
				padding: 10rpx 20rpx;
				font-family: PingFang SC;
				font-weight: 400;
				color: #FFFFFF;
				line-height: 28rpx;
				text-align: center;
				position: absolute;
				right: -20rpx;
				bottom: -20rpx;
			}
		}
	}

	.app_t {
		background-repeat: no-repeat;
		background-size: 100% 100%;
		height: 464.3rpx;
		padding: 0 30rpx;
		padding-top: 70rpx;

		.app_t_i {
			width: 60rpx;
			height: 60rpx;
			border-radius: 50%;
			margin-right: 40rpx;
			margin-top: 10rpx;
		}

		.app_t_r {
			image {
				width: 90.7rpx;
				height: 8rpx;
				margin: 0 auto;
				margin-top: 20rpx;
			}

			.app_t_r_s_active {
				// width: 88rpx;
				font-size: 44rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #000000;
				// line-height: 80rpx;
				background: linear-gradient(233deg, #FFAE26 0%, #FF652F 100%);
				-webkit-background-clip: text;
				-webkit-text-fill-color: transparent;
				text-align: center;
				margin: 0 17.5rpx;
			}

			.app_t_r_s_a {
				width: 88rpx;
				font-size: 36rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #000000;
				// line-height: 80rpx;
				margin: 0 17.5rpx;
				margin-top: 8rpx;
				text-align: center;
			}
		}
	}
</style>