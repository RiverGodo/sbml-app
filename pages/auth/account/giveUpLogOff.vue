<template>
	<view class="gulo">
		<view class="gulo_m">
			<view class="gulo_m_t">
				您的账号已提交注销申请，将在{{new Date(userData.times).getTime() | friendDate('Y年m月d日')}}之前完成审核，您可在此页面选择是否放弃注销
			</view>
			<view class="gulo_m_m w_flex_center">
				<image class="gulo_m_m_l" :src="$cdn + userData.img"></image>
				<view class="gulo_m_m_r">
					{{userData.name}}
				</view>
			</view>
			<view class="gulo_m_b">
				点击“确认放弃注销”按钮，注销流程终止，账号信息将保留，您将返回登录页面，并可使用原账号进行登录。
			</view>
		</view>
		<view @click="giveUp()" class="gulo_btn">确认放弃注销</view>
	</view>
</template>

<script>
	import common from '../../../static/js/common'
	export default {
		data() {
			return {
				userData: {
					img: '',
					name: '',
					times: '',
					token: ''
				}
			}
		},
		onLoad(options) {
			if (options.data) {
				let optionsData = options.data.split('__')
				console.log(optionsData);
				this.userData.name = optionsData[0]
				this.userData.img = optionsData[1]
				this.userData.times = optionsData[2]
				this.userData.token = optionsData[3]
			}
		},
		methods: {
			giveUp() {
				var that = this
				uni.showModal({
					title: '提示',
					content: '是否确认放弃注销',
					success: async function(res) {
						if (res.confirm) {
							console.log('用户点击确定');
							const res = await that.$post('/user/cancelDel', {
								token: that.userData.token
							})
							common.showToast('放弃注销成功，请重新登录')
							setTimeout(() => {
								that.back()
							},2000)
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.gulo {
		border-top: 1px solid #F6F6F6;

		.gulo_m {
			padding: 0 30rpx;
			margin-top: 70rpx;

			.gulo_m_t {
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #333333;
				line-height: 60rpx;
				margin-bottom: 60rpx;
			}

			.gulo_m_m {
				border-bottom: 1px solid rgba(150, 150, 150, 0.2);
				border-top: 1px solid rgba(150, 150, 150, 0.2);
				padding: 30rpx 0;

				.gulo_m_m_l {
					width: 90rpx;
					height: 90rpx;
					border-radius: 50%;
					margin-right: 30rpx;
				}

				.gulo_m_m_r {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #333333;
				}
			}

			.gulo_m_b {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #333333;
				line-height: 60rpx;
				margin-top: 60rpx;
			}
		}

		.gulo_btn {
			position: fixed;
			bottom: 20rpx;
			width: 690rpx;
			height: 80rpx;
			background: #FF712D;
			border-radius: 40rpx;
			text-align: center;
			line-height: 80rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			left: 30rpx;
			right: 30rpx;
		}
	}
</style>