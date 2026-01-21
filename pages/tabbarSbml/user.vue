<template>
	<view class="user">
		<view :style="'background-image: url('+ backImg +');'" class="u_t">
			<view class="u_t_t w_flex_start">
				<text @click="handleRanking()" class="iconfont">&#xe795;</text>
			</view>
			<view class="u_t_m w_flex_center">
				<view class="u_t_t_l">
					<image v-if="!roupeInfo.headImg" class="app_t_i" :src="$cdn + '/static/default_avatar.png'"></image>
					<image v-else class="app_t_i" :src="$cdn + roupeInfo.headImg"></image>
					<!-- <view class="u_t_t_l_b">T2</view> -->
				</view>
				<view class="u_t_t_r">
					<view class="u_t_m_t">{{roupeInfo.nickName}}</view>
					<view class="u_t_m_uid">UID:{{userInfo.id}}</view>
				</view>
				<!-- <text class="u_t_m_t">登录</text> -->
				<!-- <view class="u_t_m_b w_flex_center">
					<view class="u_t_m_b_s w_flex_center">
						<image :src="$cdn + '/static/rank1.png'" mode=""></image>
						挑战王者
					</view>
					<view class="u_t_m_b_s w_flex_center">
						<image :src="$cdn + '/static/rank1.png'"></image>
						跳绳高手
					</view>
				</view> -->
			</view>
			<view :style="'background-image: url('+ backImg2 +');'" class="u_t_b w_flex_center">
				<!-- <view @click="navTo('/pages/user/integral/integral')" class="u_t_b_s">
					<text class="iconfont">&#xe624;</text>
					<view class="u_t_b_s_t">我的积分</view>
				</view> -->
				<view v-if="isProxy" @click="navTo('/pages/proxy/proxy')" class="u_t_b_s">
					<text class="iconfont">&#xe624;</text>
					<view class="u_t_b_s_t">我的收益</view>
				</view>
				<!-- 	<view @click="waitIng()" class="u_t_b_s">
					<text class="iconfont">&#xe624;</text>
					<view class="u_t_b_s_t">我的挑战</view>
				</view> -->
				<view @click="navTo('/pages/user/userSafe')" class="u_t_b_s">
					<text class="iconfont">&#xe671;</text>
					<view class="u_t_b_s_t">账号安全</view>
				</view>
			</view>
		</view>
		<view class="u_m">
			<view class="u_m_t w_flex_center">
				<view @click="handleWith(1)" class="u_m_t_s">
					<view class="u_m_t_s_t w_flex_center">
						<image :src="$cdn + '/static/qianbao.png'"></image>
						我的余额
						<text class="iconfont">&#xe601;</text>
					</view>
					<view class="u_m_t_s_m">
						<text>¥ </text>
						{{balance.cash}}
					</view>
					<view class="u_m_t_s_b">余额总数</view>
				</view>
				<view @click="handleWith(0)" class="u_m_t_s">
					<view class="u_m_t_s_t w_flex_center">
						<image :src="$cdn + '/static/shuju.png'"></image>
						健康宝
						<!-- <text class="iconfont"></text> -->
						<text class="iconfont">&#xe601;</text>
					</view>
					<view class="u_m_t_s_m">
						{{balance.points}}<text>积分</text>
					</view>
					<view class="u_m_t_s_b">累计总额</view>
				</view>
			</view>
			<view class="u_m_c w_flex_center">
				<view @click="navTo('/pages/partner/addPartner/addPartner')" class="u_m_c_s w_flex_center">
					<view class="u_m_c_s_l">
						<view class="u_m_c_s_l_t">
							代理商入驻
						</view>
						<view class="u_m_c_s_l_b">
							诚招学校代理
							<text class="iconfont">&#xe601;</text>
						</view>
					</view>
					<image class="u_m_c_s_r" :src="$cdn + '/static/settle.png'" mode=""></image>
				</view>
				<view v-if="$store.state.device.uuid" class="line"></view>
				<view v-if="$store.state.device.uuid" @click="handleHomeWork()" class="u_m_c_s w_flex_center">
					<view class="u_m_c_s_l">
						<view class="u_m_c_s_l_t">
							我的作业
						</view>
						<view class="u_m_c_s_l_b">
							来看看有什么
							<text class="iconfont">&#xe601;</text>
						</view>
					</view>
					<image class="u_m_c_s_r" :src="$cdn + '/static/homework.png'" mode=""></image>
				</view>
			</view>
			<view class="u_m_m">
				<view @click="navTo('/pages/user/help/help')" class="u_m_m_s w_flex_center">
					帮助与反馈
					<text class="iconfont">&#xe601;</text>
				</view>
				<view v-if="$store.state.device.uuid"  @click="navTo('/pages/cloudeData/cloudeData')" class="u_m_m_s w_flex_center">
					我的跳绳数据
					<text class="iconfont">&#xe601;</text>
				</view>
				<view @click="navTo('/pages/user/refund/refund')" class="u_m_m_s w_flex_center">
					绳子订单
					<text class="iconfont">&#xe601;</text>
				</view>
				<!-- 	<view @click="navTo('/pages/partner/addPartner/addPartner')" class="u_m_m_s w_flex_center">
					加入合伙人
					<text class="iconfont">&#xe601;</text>
				</view> -->
				<view v-if="isProxy" @click="navTo('/pages/partner/partnerManage/area/area')"
					class="u_m_m_s w_flex_center">
					区域管理
					<text class="iconfont">&#xe601;</text>
				</view>
				<!-- 	<view @click="waitIng()" class="u_m_m_s w_flex_center">
					推荐给朋友
					<text class="iconfont">&#xe601;</text>
				</view> -->
				<view @click="navTo('/pages/user/aboutUs/aboutUs')" style="margin-bottom: 0;"
					class="u_m_m_s w_flex_center">
					关于我们
					<text class="iconfont">&#xe601;</text>
				</view>
			</view>
		</view>
		<uni-popup style="z-index: 999;" ref="popup" type="center">
			<view :style="'background-image: url('+ $cdn + '/static/home-back.png' +');'" class="app-popup">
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
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex'
	export default {
		data() {
			return {
				backImg: this.$cdn + '/static/user-back.png',
				backImg2: this.$cdn + '/static/user-back2.png',
				balance: {},
				seconds: 0,
				isProxy: false,
				roupeInfo: {
					nickName: '--'
				}
			}
		},
		computed: {
			...mapState(['userInfo', 'device'])
		},
		onShow() {
			this.$store.dispatch('getUserInfo');
			if (this.device.uuid) {
				this.initRoupe()
			}
			this.initUser()
		},
		methods: {
			handleHomeWork() {
				this.navTo('/pages/homeWork/homeWork', {
					login: true
				})
			},
			handleWith(type) {
				this.navTo('/pages/user/property/property?type=' + type)
			},
			handleRanking() {
				if (this.device.uuid) {
					this.navTo('/pages/user/userInfo')
				} else {
					// this.navTo('/pages/btLink/btLink')
					this.$refs.popup.open()
				}
			},
			connect() {
				this.$refs.popup.close()
				this.navTo('/pages/btLink/btLink', {
					login: true
				})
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
			async initRoupe() {
				const res = await this.$get('/rope-device/searchRopeDataMsg', {
					uuid: this.$store.state.device.uuid
				})
				this.roupeInfo = res.data
				const res2 = await this.$get('/rope-device/getRopeSeconds', {
					uuid: this.$store.state.device.uuid
				})
				this.seconds = res.data
			},
			async initUser() {
				const res2 = await this.$get('/wallet/balance')
				this.balance = res2.data
				const res3 = await this.$get('/user/isProxy')
				this.isProxy = res3.data
			},
			waitIng() {
				this.$util.msg("敬请期待");
			}
		}
	}
</script>

<style lang="scss" scoped>
	page {
		background-color: #F6F6F6;
	}

	.u_m_c {
		// width: 690rpx;
		height: 130rpx;
		background: #FFFFFF;
		border-radius: 20rpx;
		margin-top: 35rpx;
		margin-bottom: 44rpx;
		padding-left: 26rpx;
		padding-right: 29rpx;
		justify-content: space-between;

		.line {
			width: 1rpx;
			height: 77rpx;
			background: #FFFFFF;
			border: 1px solid #969696;
			border-radius: 20rpx;
			margin: 0 28rpx;
			opacity: 0.1;
		}
		.u_m_c_s{
			margin: 0 auto;
		}
		.u_m_c_s_l_t {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			margin-bottom: 16rpx;
		}

		.u_m_c_s_l_b {
			font-size: 18rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;

			text {
				font-size: 16rpx;
			}
		}

		.u_m_c_s_r {
			width: 77rpx;
			height: 77rpx;
			margin-left: 40rpx;
		}
	}

	.user {
		background-color: #F6F6F6;
		min-height: 100vh;
		// padding-bottom: 100rpx;
	}

	.u_m_m {
		background: #FFFFFF;
		border-radius: 20rpx;
		padding: 48rpx 0;
		padding-left: 36rpx;
		padding-right: 48rpx;

		.u_m_m_s {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #333333;
			// line-height: 80rpx;
			margin-bottom: 60rpx;
			justify-content: space-between;
		}
	}

	.u_m {
		background: #F6F6F6;
		border-radius: 30rpx;
		padding: 0 30rpx;
		padding-top: 128rpx;
		margin-top: -24rpx;

		.u_m_t {
			justify-content: space-between;
			margin-bottom: 30rpx;

			.u_m_t_s {
				// width: 330rpx;
				// height: 240rpx;
				background: #FFFFFF;
				border-radius: 20rpx;
				padding-top: 26rpx;
				padding-left: 30rpx;
				padding-right: 20rpx;
				padding-bottom: 34rpx;

				.u_m_t_s_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
				}

				.u_m_t_s_t {
					image {
						width: 40rpx;
						height: 40rpx;
						margin-right: 6rpx;
					}

					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;

					.iconfont {
						font-size: 20rpx;
						width: 40rpx;
						height: 40rpx;
						text-align: center;
						line-height: 40rpx;
						margin-left: 90rpx;
					}
				}

				.u_m_t_s_m {
					margin: 40rpx 0;
					font-size: 48rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;

					text {
						font-size: 26rpx;
					}
				}
			}
		}
	}

	.user {
		.u_t_b_s {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #CFB093;

			.iconfont {
				font-size: 40rpx;
				margin-bottom: 20rpx;
				display: block;
			}
		}
	}

	.u_t_b {
		background-repeat: no-repeat;
		background-size: 100% 100%;
		margin: 0 30rpx;
		margin-top: 140rpx;
		// height: 140rpx;
		padding-top: 33rpx;
		padding-bottom: 23rpx;
		justify-content: space-around;
		text-align: center;
		position: absolute;
		width: 690rpx;
	}

	.u_t_m {
		margin: 0 30rpx;
		margin-top: 10rpx;

		.u_t_m_t {
			font-size: 44rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
		}

		.u_t_m_b {
			margin-top: 33rpx;

			.u_t_m_b_s {
				background: rgba(0, 0, 0, 0.15);
				border-radius: 30rpx;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				padding: 14rpx 10rpx;
				padding-right: 21rpx;
				margin-right: 16rpx;

				image {
					width: 53rpx;
					height: 33rpx;
					margin-right: 5rpx;
				}
			}
		}
	}

	.user {
		.u_t {
			width: 100%;
			height: 500rpx;
			background-repeat: no-repeat;
			background-size: 100% 100%;
			padding-top: 120rpx;

			.u_t_t {
				justify-content: space-between;
				margin-left: 32rpx;
				margin-right: 42rpx;

				text {
					margin-left: auto;
				}

				// .u_t_t_l {
				// 	position: relative;

				// 	.u_t_t_l_b {
				// 		width: 30rpx;
				// 		height: 30rpx;
				// 		background: #F1480D;
				// 		border-radius: 50%;
				// 		font-size: 18rpx;
				// 		font-family: Source Han Sans CN;
				// 		font-weight: bold;
				// 		color: #FFFFFF;
				// 		text-align: center;
				// 		line-height: 30rpx;
				// 		position: absolute;
				// 		right: 0;
				// 		bottom: 0;
				// 	}
				// }



				.iconfont {
					font-size: 50rpx;
					color: #ffffff;
				}
			}
		}
	}

	.u_t_t_l {
		margin-right: 26rpx;

		.app_t_i {
			width: 90rpx;
			height: 90rpx;
			border-radius: 50%;
		}

	}

	.u_t_m_uid {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #FFFFFF;
		// margin-top: 25rpx;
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