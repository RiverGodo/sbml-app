<template>
	<view class="hw">
		<view class="hw_t">
			<view class="hw_t_t">{{workData.name}}</view>
			<view class="hw_t_m">
				作业内容：{{workData.num}}/{{workData.seconds}}秒 </br>
				完成时间：{{workData.overTime}}
			</view>
			<view v-show="!showDetial" class="hw_t_h">
				<view class="hw_t_h_m">竞赛模式： <text v-if="workData.mode == 0">计数</text> <text v-if="workData.mode == 1">计时</text></view>
				<view class="hw_t_h_m">目标数量： <text>{{workData.num}}</text> </view>
				<view class="hw_t_h_m">达标时长： <text>{{workData.seconds}}秒</text> </view>
			</view>
			<view v-show="!showDetial" class="hw_t_h2">
				<view class="hw_t_h2_t">
					跳绳要求：
				</view>
				<view class="hw_t_h2_m">
					{{workData.conditionRule}}
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		onLoad(options) {
			this.id = options.id
			this.init(options.id)
		},
		data() {
			return {
				showDetial: false,
				id: '',
				workData: {}
			}
		},
		methods: {
			async init(id) {
				const res = await this.$get('/job/detail', {
					id: this.id
				})
				this.workData = res.data
			}
		}
	}
</script>

<style lang="scss" scoped>
	.hw {
		min-height: 100vh;
		background-color: #F6F6F6;
		padding: 40rpx 0;

		.hw_b {
			width: 690rpx;
			height: 80rpx;
			background: #FF6E2E;
			border-radius: 40rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			line-height: 80rpx;
			text-align: center;
			margin: 0 auto;
		}

		.hw_m {
			margin: 0 30rpx;
			margin-top: 50rpx;

			.hw_m_t {
				font-size: 32rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				margin-bottom: 30rpx;
				// line-height: 48rpx;
			}

			.hw_m_m_s {
				width: 690rpx;
				height: 151rpx;
				background: #FFFFFF;
				border-radius: 20rpx;
				margin-bottom: 40rpx;
				justify-content: space-between;
				padding-left: 50rpx;
				padding-right: 32rpx;

				.hw_m_m_s_l {
					font-size: 28rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
				}

				.hw_m_m_s_r {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FF6E2E;
				}
			}
		}

		.hw_t_h {
			margin-top: 36rpx;
			border-bottom: 1px solid rgba(150, 150, 150, 0.2);
			padding-bottom: 46rpx;

			.hw_t_h_m {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				line-height: 60rpx;

				text {
					color: #000000;
				}
			}
		}

		.hw_t_h2 {
			margin-top: 45rpx;

			// padding-bottom: 50rpx;
			.hw_t_h2_t {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				margin-bottom: 30rpx;
			}

			.hw_t_h2_m {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
			}
		}

		.hw_t {
			width: 690rpx;
			background: #FFFFFF;
			border-radius: 20rpx;
			margin: 0 auto;
			padding: 0 30rpx;
			padding-top: 50rpx;
			padding-bottom: 30rpx;

			.hw_t_t {
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				margin-bottom: 35rpx;
			}

			.hw_t_m {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				line-height: 48rpx;
				border-bottom: 1px solid rgba(150, 150, 150, 0.2);
				padding-bottom: 44rpx;
			}

			.hw_t_b {
				text-align: center;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFA327;
				// line-height: 60rpx;
				margin-top: 37rpx;
			}
		}
	}
</style>