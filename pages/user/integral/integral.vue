<template>
	<view class="integral">
		<view :style="'background-image: url('+ backImg +');'" class="integral_t">
			<view class="integral_t_t w_flex_center">
				<text @click="handleBack" class="iconfont">&#xe629;</text>
				<view class="integral_t_t_m">我的积分</view>
				<!-- <view @click="navTo('/pages/user/integral/integralDetial')" class="integral_t_t_r">查看明细</view> -->
			</view>
			<view class="integral_t_m">
				<view class="integral_t_m_t">我的积分</view>
				<view class="integral_t_m_n">{{balance.points}}</view>
				<view @click="navTo('/pages/user/property/property?type=0')" class="integral_t_m_b">积分明细</view>
			</view>
			<view class="integral_t_b w_flex_center">
				<view class="integral_t_b_l">
					<view class="integral_t_b_l_t">
						分享好友即可获得<text>10</text>积分
					</view>
					<view class="integral_t_b_l_b">
						今日可分享次数：1次
					</view>
				</view>
				<view @click="handleShare" class="integral_t_b_r">
					立即分享
				</view>
			</view>
		</view>
		<view class="integral_m">
			<view class="integral_m_t">
				积分攻略
			</view>
			<view class="integral_m_m">
				<view class="integral_m_m_s w_flex_center">
					<text class="iconfont">&#xe632;</text>
					<view class="integral_m_m_c">
						<view class="integral_m_m_c_t">
							观看广告
						</view>
						<view class="integral_m_m_c_b">
							用户看广告的积分每日获取上限值为 500积分
						</view>
					</view>
					<!-- <view class="integral_m_m_r">
						去观看
					</view> -->
				</view>
				<view class="integral_m_m_s w_flex_center">
					<text class="iconfont">&#xe64c;</text>
					<view class="integral_m_m_c">
						<view class="integral_m_m_c_t">
							用户完善个人信息
						</view>
						<view class="integral_m_m_c_b">
							完成上传头像、昵称、性别、身高、 出生日期、运动爱好任何项
						</view>
					</view>
					<view class="integral_m_m_r w_flex_center">
						+10 <image :src="$cdn + '/static/coin.png'"></image>
					</view>
				</view>
				<view class="integral_m_m_s w_flex_center">
					<text class="iconfont">&#xe62e;</text>
					<view class="integral_m_m_c">
						<view class="integral_m_m_c_t">
							校区信息填写
						</view>
						<view class="integral_m_m_c_b">
							完成个人信息中地区和学校信息， 姓名填写
						</view>
					</view>
					<view class="integral_m_m_r w_flex_center">
						+15 <image :src="$cdn + '/static/coin.png'"></image>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				backImg: this.$cdn + '/static/integral-back1.png',
				balance:''
			}
		},
		onLoad() {
			this.initUser();
		},
		methods: {
			handleShare() {
				console.log('分享');
				uni.share({
					provider: "weixin",
					scene: "WXSceneSession",
					type: 2,
					imageUrl: "https://sbml-img.51uhj.com/static/login.png",
					success: function (res) {
						console.log("success:" + JSON.stringify(res));
					},
					fail: function (err) {
						console.log("fail:" + JSON.stringify(err));
					}
				});
			},
			handleBack() {
				uni.navigateBack();
			},
			async initUser() {
				const res2 = await this.$get('/wallet/balance')
				this.balance = res2.data
			}
		}
	}
</script>

<style lang="scss" scoped>
	.integral {
		background-color: #F6F6F6;
		height: 100vh;

		.integral_m_m_s {
			margin-bottom: 50rpx;
		}

		.integral_m {
			margin: 0 30rpx;
			margin-top: 100rpx;
			background: #FFFFFF;
			border-radius: 20rpx;
			padding: 0 32rpx;
			padding-top: 38rpx;
			padding-bottom: 16rpx;

			.integral_m_t {
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				margin-bottom: 50rpx;
			}

			.iconfont {
				font-size: 50rpx;
				margin-right: 30rpx;
			}

			.integral_m_m_c {
				.integral_m_m_c_t {
					font-size: 28rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-bottom: 20rpx;
				}

				.integral_m_m_c_b {
					font-size: 22rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					line-height: 36rpx;
					width: 350rpx;
				}
			}

			.integral_m_m_r {
				margin-left: auto;
				width: 132rpx;
				height: 60rpx;
				background: linear-gradient(233deg, #FFAE26, #FF652F);
				border-radius: 30rpx;
				text-align: center;
				font-size: 26rpx;
				font-family: Adobe Heiti Std;
				font-weight: normal;
				color: #FFFFFF;
				line-height: 60rpx;
				justify-content: center;

				image {
					width: 44rpx;
					height: 44rpx;
					margin-left: 12rpx;
				}
			}
		}

		.integral_t_b {
			background: #FFFFFF;
			border-radius: 20rpx;
			margin: 0 30rpx;
			margin-top: 50rpx;
			padding: 0 32rpx;
			padding-top: 48rpx;
			padding-bottom: 57rpx;
			justify-content: space-between;

			.integral_t_b_l {
				.integral_t_b_l_t {
					font-size: 30rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-bottom: 24rpx;

					text {
						font-size: 48rpx;
					}
				}

				.integral_t_b_l_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
				}
			}

			.integral_t_b_r {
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
			}
		}

		.integral_t_m {
			margin: 0 30rpx;
			margin-top: 100rpx;

			.integral_t_m_t {
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				text-shadow: 0rpx 5rpx 9rpx rgba(255, 113, 45, 0.6);
				margin-bottom: 30rpx;
			}

			.integral_t_m_n {
				font-size: 80rpx;
				font-family: Arial;
				font-weight: normal;
				color: #FFFFFF;
				text-shadow: 0rpx 5rpx 9rpx rgba(255, 113, 45, 0.6);
				margin-bottom: 35rpx;
			}

			.integral_t_m_b {
				width: 210rpx;
				height: 80rpx;
				background: linear-gradient(89deg, #FD8200, #FF3637);
				border-radius: 40rpx;
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
				text-align: center;
				line-height: 80rpx;
			}
		}

		.integral_t {
			background-repeat: no-repeat;
			background-size: 100% 100%;
			width: 100%;
			height: 700rpx;
			padding-top: 70rpx;

			// .integral_t_t {
			// 	margin-left: 40rpx;
			// 	margin-right: 30rpx;
			// 	justify-content: space-between;

			// 	.iconfont {
			// 		color: #FFFFFF;
			// 		font-size: 30rpx;
			// 	}

			// 	.integral_t_t_m {
			// 		font-size: 36rpx;
			// 		font-family: Source Han Sans CN;
			// 		font-weight: bold;
			// 		color: #FFFFFF;
			// 	}

			.integral_t_t_r {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				position: absolute;
				right: 0;
			}

			// }
			.integral_t_t {
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
				position: relative;
				margin: 0 30rpx;

				.iconfont {
					position: absolute;
				}

				.integral_t_t_m {
					margin: 0 auto;
				}
			}
		}
	}
</style>