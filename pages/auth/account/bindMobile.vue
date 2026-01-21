<template>
	<view class="app">
		<!-- <common-wx-header name="注册" /> -->
		<view class="container">
			<!-- 	<view class="back-btn" @click="navBack">
				<text class="iconfont">&#xe629;</text>
			</view> -->
			<view class="wrapper">
				<!-- <view class="welcome">
					<view>请绑定您的手机号</view>
				</view> -->
				<view class="input-wrap pwd-wrap row">
					<!-- <text class="iconfont icon-phone">&#xe633;</text> -->
					<text v-if="mobileState">{{mobile}}</text>
					<input v-else class="input" v-model="mobile" type="number" maxlength="11" placeholder="手机号码" />
				</view>
				<view class="input-wrap row">
					<!-- <text class="iconfont icon-pwd">&#xe613;</text> -->
					<input class="input" v-model="code" type="number" maxlength="6" placeholder="手机验证码" />
					<mix-code v-if="codeState" class="mixcode" :phone="mobile" action="reg"></mix-code>
				</view>
				<button v-if="mobileState" class="in-button" @click="regNext" type="default">下一步</button>
				<button v-else class="in-button" @click="reg" type="default">绑定</button>
				<!-- <mix-button ref="confirmBtn" text="绑定" marginTop="80rpx" @onConfirm="reg"></mix-button> -->
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				code: '',
				mobile: '',
				mobileState: false,
				codeState:true
			}
		},
		created() {
			this.mobile = this.$store.state.userInfo.mobile ? this.$store.state.userInfo.mobile : ''
			this.mobileState = this.$store.state.userInfo.mobile ? true : false
			if (this.mobileState) {
				uni.setNavigationBarTitle({
					title: "更换号码"
				})
			} else {
				uni.setNavigationBarTitle({
					title: "绑定手机号"
				})
			}
		},
		methods: {
			async reg() {
				const res = await this.$post('/user/bind', {
					phone: this.mobile,
					code: this.code
				});
				this.$util.msg('绑定成功');
				this.$store.dispatch('getUserInfo');
				setTimeout(() => {
					this.back();
				}, 1000)
			},
			async regNext() {
				const res = await this.$post('/user/unbind', {
					phone: this.mobile,
					code: this.code
				});
				this.$util.msg('取消绑定成功，请重新绑定');
				this.mobileState = false
				this.mobile = ''
				this.code = ''
				uni.setNavigationBarTitle({
					title: "绑定手机号"
				})
				this.codeState = false
				this.$nextTick(() => {
					this.codeState = true
				})
			},
			navBack() {
				this.back();
			},
		}
	}
</script>

<style>
</style>
<style scoped lang='scss'>
	.in-button {
		width: 690rpx;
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
		margin-top: 73rpx;
	}

	.mixcode {
		padding: 36rpx 44rpx;
		border-radius: 8rpx;
	}

	.container {
		position: relative;
	}

	.back-btn {
		position: absolute;
		top: 30rpx;
		left: 30rpx;
		z-index: 99;
		background: rgba(0, 0, 0, .5);
		width: 60rpx;
		height: 60rpx;
		border-radius: 30rpx;
		align-items: center;
		display: flex;
		justify-content: center;

		.iconfont {
			font-size: 36rpx;
			color: #fff;
		}
	}

	.input-wrap {
		background: #fff;
		border-radius: 20rpx;
		height: 100rpx;
		margin: 0 30rpx;
		margin-bottom: 42rpx;
		padding-right: 20rpx;
		border: 1px solid #EEEEEE;
		border-radius: 20rpx;
		padding: 0 27rpx;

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

	.wrapper {
		padding-top: 68rpx;
		z-index: 90;
		padding-bottom: 40rpx;
	}

	.welcome {
		position: relative;
		margin-bottom: 100rpx;
		text-align: center;
		font-size: 30rpx;
		color: #555;
		font-weight: bold;
		display: flex;
		flex-direction: column;

		.tips {
			font-size: 24rpx;
			color: #666;
			font-weight: normal;

			.iconfont {
				color: $base-color;
			}
		}
	}

	.tip {
		margin-top: 50rpx;
		display: flex;
		align-items: center;
		justify-content: center;

		text {
			font-size: 28rpx;
			color: #111;

			&.apply {
				color: $base-color;
				text-decoration: underline;
				padding-left: 10rpx;
			}
		}
	}
</style>