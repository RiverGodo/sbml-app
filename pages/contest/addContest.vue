<template>
	<view class="ac">
		<view class="ac_m">
			<view class="ac_m_s">
				<view class="ac_m_s_t">
					竞赛名称
				</view>
				<view class="ac_m_s_m">
					<input placeholder="请输入赛事名称" type="text" v-model="name" />
				</view>
			</view>
			<view @click="areaVisible = true" class="ac_m_s">
				<view class="ac_m_s_t">
					竞赛区域
				</view>
				<view class="ac_m_s_m">
					{{area ? area : '请选择竞赛区域'}} <text>▼</text>
				</view>
			</view>
			<view @click="modeVisible = true" class="ac_m_s">
				<view class="ac_m_s_t">
					竞赛模式
				</view>
				<view v-if="mode === '1'" class="ac_m_s_m">
					计时 <text>▼</text>
				</view>
				<view v-if="mode === '0'" class="ac_m_s_m">
					计数 <text>▼</text>
				</view>
			</view>
			<view @click="secondsVisible = true" v-if="mode === '1'" class="ac_m_s">
				<view class="ac_m_s_t">
					目标时长
				</view>
				<view class="ac_m_s_m">
					{{timeString ? timeString : '请选择目标时长'}} <text>▼</text>
				</view>
			</view>
			<view @click="numVisible = true" v-if="mode === '0'" class="ac_m_s">
				<view class="ac_m_s_t">
					目标个数
				</view>
				<view class="ac_m_s_m">
					{{num ? num +'个' : '请选择目标个数'}} <text>▼</text>
				</view>
			</view>
			<view class="ac_m_s">
				<view class="ac_m_s_t">
					比赛时间
				</view>
				<view @click="$refs.calendar.open()" class="ac_m_s_m">
					<view v-if="raceBeginTime && raceEndTime">{{raceBeginTime}}至{{raceEndTime}} </view>
					<view v-else>请选择比赛时间</view> <text class="iconfont">&#xe64e;</text>
				</view>
			</view>
			<view class="ac_m_s">
				<view class="ac_m_s_t">
					活动地址
				</view>
				<textarea class="ac_textarea" v-model="raceLocation" placeholder="请输入详细地址" />
			</view>
			<view class="ac_m_s">
				<view class="ac_m_s_t">
					裁判选择
				</view>
				<view v-for="(value,key,index) in selectTeacherList" :key="key" class="ac_m_s_m_s">
					{{key}} : <text v-for="(item2,index2) of value" :key="index2">{{item2.name}},</text>
				</view>
				<button @click="addReferee" class="ac_m_s_b">添加/修改</button>
			</view>
			<view class="ac_m_s">
				<view class="ac_m_s_t">
					比赛规则与奖励
				</view>
				<textarea class="ac_textarea" v-model="rule" placeholder="请输入规则" />
			</view>
			<button @click="publishRace" class="ac_b">确认发布</button>
		</view>
		<w-picker :visible.sync="areaVisible" mode="selector" :defaultProps="areaProps" @confirm="onConfirmArea($event)"
			:value="areaRegion" default-type="name" :options="areaOptions" ref="selector"></w-picker>
		<w-picker :visible.sync="modeVisible" mode="selector" @confirm="onConfirmMode($event)" :value="mode"
			default-type="name" :options="modeOptions" ref="selector"></w-picker>
		<uni-calendar ref="calendar" :insert="false" :lunar="true" :start-date="new Date().getTime() | friendDate" :end-date="'2024-5-20'"
			:range="true" @confirm="changeData" />
		<w-picker :visible.sync="secondsVisible" mode="linkage" :value="secondsRegion" :options="secondsOptions"
			:level="2" default-type="id" @confirm="onConfirmSeconds($event)" :default-props="secondsProps"
			ref="linkage">
			<view class="picker">目标时长</view>
			<view class="minute">分</view>
			<view class="seconds">秒</view>
		</w-picker>
		<w-picker :visible.sync="numVisible" mode="selector" @confirm="onConfirmNum($event)" :value="numRegion"
			default-type="name" :options="numOptions" ref="selector"></w-picker>
	</view>
</template>

<script>
	import common from '../../static/js/common'
	export default {
		data() {
			return {
				area: '',
				name: '',
				seconds: '',
				num: '',
				rule: '',
				raceLocation: '',
				mode: '0',
				raceBeginTime: '',
				raceEndTime: '',
				timeString: '',
				selectTeacherList: {},
				areaVisible: false,
				areaRegion: '',
				areaProps: {
					label: "area",
					value: "id",
					children: "children"
				},
				areaOptions: [],
				modeVisible: false,
				modeOptions: [{
					"label": '计数',
					"value": '0'
				}, {
					"label": '计时',
					"value": '1'
				}, ],
				secondsVisible: false,
				secondsRegion: '',
				secondsOptions: [],
				secondsProps: {
					label: "name",
					value: "id",
					children: "children"
				},
				numVisible: false,
				numRegion: '',
				numOptions: [{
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
				}]
			}
		},
		onLoad() {
			this.fromatTime()
		},
		onUnload() {
			uni.removeStorageSync('refereeList')
		},
		onShow() {
			this.init()
			if (uni.getStorageSync('refereeList')) {
				this.selectTeacherList = JSON.parse(uni.getStorageSync('refereeList'))
			}
		},
		methods: {
			fromatTime() {
				for (var i = 0; i < 31; i++) {
					this.secondsOptions.push({
						name: String(i).length === 1 ? '0' + i : i,
						id: i,
						children: []
					})
					for (var p = 0; p < 60; p++) {
						this.secondsOptions[i].children.push({
							name: String(p).length === 1 ? '0' + p : p,
							id: p
						})
					}
				}
				this.secondsOptions.shift()
			},
			async init() {
				const res2 = await this.$get('/partner/myArea')
				this.areaOptions = res2.data.records
			},
			addReferee() {
				if (!this.area) {
					common.showToast("请选择竞赛区域")
					return
				}
				this.navTo('/pages/contest/addReferee?area=' + this.area)
			},
			async publishRace() {
				if (!this.name) {
					common.showToast("请输入赛事名称")
					return
				}
				if (!this.area) {
					common.showToast("请选择竞赛区域")
					return
				}
				if (!this.raceBeginTime) {
					common.showToast("请选择竞赛开始时间")
					return
				}
				if (!this.raceEndTime) {
					common.showToast("请选择竞赛结束时间")
					return
				}
				if (!this.raceLocation) {
					common.showToast("请输入活动详细地址")
					return
				}
				if (!this.rule) {
					common.showToast("请输入比赛规则与奖励")
					return
				}
				if (Object.keys(this.selectTeacherList).length == 0) {
					common.showToast("请添加裁判")
					return
				}
				if (this.mode === '0' && !this.num) {
					common.showToast("请选择目标个数")
					return
				}
				if (this.mode === '1' && !this.seconds) {
					common.showToast("请选择目标时间")
					return
				}
				let teachers = []
				for (let var1 in this.selectTeacherList) {
					this.selectTeacherList[var1].forEach((element) => {
						teachers.push(element.id)
					})
				}
				let prams = {
					area: this.area,
					mode: this.mode * 1,
					name: this.name,
					num: this.num,
					raceBeginTime: this.raceBeginTime + " 00:00:00",
					raceEndTime: this.raceEndTime + " 23:59:59",
					raceLocation: this.raceLocation,
					rule: this.rule,
					seconds: this.seconds,
					teachers: JSON.stringify(teachers)
				}
				// console.log(prams);
				const res = await this.$post('/partner/publishRace', prams)
				common.showToast("发布新赛事成功")
				this.navTo('/pages/contest/contest')
			},
			onConfirmNumber(event) {
				this.defaultRegion2 = String(event.result)
			},
			onConfirmMode(event) {
				this.mode = String(event.value)
			},
			changeData(event) {
				this.raceBeginTime = event.range.before
				this.raceEndTime = event.range.after
				this.$forceUpdate();
			},
			onConfirmArea(event) {
				this.area = String(event.result)
				this.selectTeacherList = {}
				uni.removeStorageSync('refereeList')
			},
			onConfirmSeconds(event) {
				let string1 = String(event.value[0]).length === 1 ? '0' + event.value[0] : event.value[0]
				let string2 = '00'
				if (event.value[1]) {
					string2 = String(event.value[1]).length === 1 ? '0' + event.value[1] : event.value[1]
				}
				this.timeString = string1 + "分" + string2 + '秒'
				this.seconds = parseInt(event.value[0]) * 60 + (event.value[1] ? parseInt(event.value[1]) : 0)
			},
			onConfirmNum(event) {
				this.num = event.value
			}
		}
	}
</script>

<style lang="scss" scoped>
	.seconds {
		position: absolute;
		left: 550rpx;
		right: 0;
		top: 330rpx;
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
		top: 330rpx;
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

	.ac {
		min-height: 100vh;
		background: #F6F6F6;
		padding-top: 42rpx;
		padding-bottom: 46rpx;

		.ac_b {
			width: 630rpx;
			height: 80rpx;
			background: #FF6E2E;
			border-radius: 40rpx;
			margin: 0 auto;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			line-height: 80rpx;
			text-align: center;
		}

		.ac_m {
			background: #FFFFFF;
			border-radius: 20rpx;
			margin: 0 30rpx;
			padding: 0 30rpx;
			padding-top: 60rpx;
			padding-bottom: 53rpx;

			.ac_m_s_b {
				width: 190rpx;
				height: 60rpx;
				background: #FF6E2E;
				border-radius: 30rpx;
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				line-height: 60rpx;
				text-align: center;
				margin-top: 40rpx;
			}

			.ac_m_s_m_s {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
				line-height: 34rpx;
				margin-bottom: 20rpx;
			}

			.ac_m_s {
				margin-bottom: 44rpx;

				.ac_textarea {
					width: 630rpx;
					height: 205rpx;
					background: #F6F6F6;
					border: 1px solid #EEEEEE;
					border-radius: 20rpx;
					padding: 30rpx 24rpx;
				}
			}

			.ac_m_s_t {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
				line-height: 34rpx;
				margin-bottom: 27rpx;
			}

			.ac_m_s_m {
				height: 85rpx;
				border: 1px solid #EEEEEE;
				border-radius: 20rpx;
				display: flex;
				align-items: center;
				padding: 0 25rpx;
				justify-content: space-between;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;

				input {
					width: 100%;
					font-size: 26rpx;
				}

				text {
					font-size: 1rpx;
					transform: scale(0.5);
				}

				.iconfont {
					transform: scale(1);
					font-size: 30rpx;
				}
			}
		}
	}
</style>