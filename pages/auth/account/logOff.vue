<template>
	<view class="lo">
		<view v-if="tap === 1" class="lo_1">
			<view class="lo_1_m">
				<view class="lo_1_m_s">
					<view class="lo_1_m_s_t">
						一、注销帐号必须符合以下条件：
					</view>
					<view class="lo_1_m_s_m">
						1.不存在正在审核中的提现申请； </br>
						2.帐号处于正常状态，不存在被禁用等限制情形。
					</view>
				</view>
				<view class="lo_1_m_s">
					<view class="lo_1_m_s_t">
						二、注销后的帐号，信息会被清空：
					</view>
					<view class="lo_1_m_s_m">
						1.帐号中的头像、昵称、学校信息、姓名等身份信息将被清空。</br>
						2.帐号中的跳绳记录将被清空。</br>
						3.帐号中的积分、现金余额将被清空。
					</view>
				</view>
			</view>
			<view @click="changeTap(2)" class="lo_1_b">
				同意并申请注销账号
			</view>
		</view>
		<view v-if="tap === 2" class="lo_1">
			<view class="lo_1_m">
				<view class="input-wrap pwd-wrap row">
					{{mobile}}
					<!-- <text class="iconfont icon-phone">&#xe633;</text> -->
					<!-- <input class="input" v-model="mobile" type="number" maxlength="11" placeholder="手机号码" /> -->
				</view>
				<view class="input-wrap row">
					<!-- <text class="iconfont icon-pwd">&#xe613;</text> -->
					<input class="input" v-model="code" type="number" maxlength="6" placeholder="输入验证码" />
					<mix-code :phone="mobile"></mix-code>
				</view>
			</view>
			<view @click="changeTap(3)" class="lo_1_b">
				验证后申请注销账号
			</view>
		</view>
		<view v-if="tap === 3" class="lo_1">
			<view class="lo_3_m">
				<text class="iconfont">&#xe669;</text>
				<view class="title">注销账号申请已提交审核</view>
				<view class="desc">注销账号申请将在5-7个工作日内完成审核， 正式注销前可通过账号登录终止注销流程</view>
				<view @click="redirect()" class="lo_3_m_b">我知道了</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex'
	export default {
		data() {
			return {
				tap: 1,
				code: '',
				mobile:''
			}
		},
		computed: {
			...mapState(['userInfo'])
		},
		onShow() {
			this.mobile = this.userInfo.mobile
			console.log(this.userInfo,9090909090);
		},
		methods: {
			redirect() {
				uni.redirectTo({
					url: '/pages/auth/login'
				})
			},
			async changeTap(tap) {
				if(this.userInfo.mobile){
					if (tap === 3) {
						const res = await this.$post('/user/del', {
							code: this.code
						})
						this.$store.commit('logout');
						this.tap = tap
					} else {
						this.tap = tap
					}
				}else{
					uni.showModal({
						title: '温馨提示',
						content: '是否去绑定手机号',
						confirmColor: "#FC5C39",
						success: (res) => {
							if (res.confirm) {
								this.navTo("/pages/auth/account/bindMobile");
							}
						}
					});
				}
			}
		}
	}
</script>

<style scoped lang="scss">
	.lo_3_m {
		text-align: center;

		.iconfont {
			width: 140rpx;
			height: 140rpx;
			// background: #00D14C;
			border-radius: 50%;
			font-size: 140rpx;
			color: #00D14C;

			display: block;
			margin: 0 auto;
			margin-bottom: 46rpx;
		}

		.title {
			font-size: 32rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			line-height: 43rpx;
			margin-bottom: 33rpx;
		}

		.desc {
			width: 489rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			margin: 0 auto;
			margin-bottom: 72rpx;
		}

		.lo_3_m_b {
			width: 476rpx;
			height: 80rpx;
			background: #FF712D;
			border-radius: 40rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			line-height: 80rpx;
			margin: 0 auto;
		}
	}

	.lo {
		border-top: 1px solid #f6f6f6;

		.lo_1 {
			margin-left: 33rpx;
			margin-right: 46rpx;
			margin-top: 69rpx;
		}

		.lo_1_m_s {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #333333;
			line-height: 60rpx;

			.lo_1_m_s_t {
				font-size: 28rpx;
				color: #333333;
				font-weight: Bold;
				margin-top: 69rpx;
			}
		}

		.lo_1_b {
			position: fixed;
			bottom: 20rpx;
			width: 690rpx;
			height: 80rpx;
			background: #FF712D;
			border-radius: 40rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			line-height: 80rpx;
			text-align: center;
			left: 30rpx;
			right: 30rpx;
		}
	}

	.input-wrap {
		background: #fff;
		border-radius: 20rpx;
		height: 100rpx;
		border: 1px solid #eeeeee;
		margin-bottom: 42rpx;
		padding: 0 28rpx;
		// margin: 10rpx 60rpx 0;
		// padding-right: 20rpx;

		&.pwd-wrap {
			position: relative;
			z-index: 100;
		}

		.input {
			flex: 1;
			font-size: 28rpx;
			color: #333;
		}

		.iconfont {
			width: 80rpx;
			text-align: center;
			color: #999;

			&.icon-phone {
				font-size: 38rpx;
			}

			&.icon-code {
				font-size: 40rpx;
			}

			&.icon-invite {
				font-size: 30rpx;
			}

			&.icon-pwd {
				font-size: 40rpx;
			}
		}

		.icon-eye {
			width: auto;
			padding: 20rpx;
			font-size: 48rpx;
			color: #999;
			transform: translateX(14rpx);
		}
	}
</style>