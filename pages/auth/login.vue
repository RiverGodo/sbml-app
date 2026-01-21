<template>
	<view class="app">
		<!-- <common-wx-header name="登录" /> -->
		<view class="container">
			<view class="agreement ">
				<view class="agreement_t w_flex_center">
					<text class="iconfont" :class="{active: agreement}"
						@click="checkAgreement">{{agreement? '&#xe63d;': '&#xe63e;'}}</text>
					<text @click="checkAgreement">登录即代表您同意</text>
				</view>
				<view class="agreement_b">
					<text class="tit" @click="navToAgreementDetail(9)">《用户协议》</text>
					<text class="tit" @click="navToAgreementDetail(10)">《隐私政策》</text>
				</view>
			</view>
			<view class="logo_container">
				<image :src="cdn + '/static/login.png'" mode="widthFix" class="logo" />
				<view class="logo_container_t1">凝聚正能量、携手少年强</view>
				<view class="logo_container_t2">就在神比孖良</view>
			</view>
			<view class="wrapper">
				<view v-if="isWxSet" @click="login()"
					:style="'background-image: url('+ cdn + '/static/login-btn.png' +');'" class="wrapper_btn">
					<text class="iconfont">&#xe65c;</text>
					微信登录
				</view>
				<view @click="loginApple()" class="wrapper_btn apple_btn" v-if='isIos'>
					<image :src="cdn + '/static/apple-btn.png'" mode="widthFix" />
					apple登录
				</view>
				<view v-if="!isWxSet && !isIos" @click="login()"
					:style="'background-image: url('+ cdn + '/static/login-btn.png' +');'" class="wrapper_btn">
					<text class="iconfont">&#xe65c;</text>
					微信登录
				</view>
			</view>
		</view>
		<mix-loading v-if="isLoading" />
		<uni-popup ref="popup" type="center">
			<view class="popup_c">
				<view class="popup_t">放弃账号注销</view>
				<view class="popup_d">账号正在注销审核中，是否放弃注销</view>
				<view class="popup_b w_flex_center">
					<view @click="$refs.popup.close()" class="popup_b_l">
						取消
					</view>
					<view @click="giveUpLogOff()" class="popup_b_r">
						放弃注销
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	// import CommonWxHeader from "../../components/common-wx-header/common-wx-header.vue";
	import common from '@/static/js/common.js';
	export default {
		data() {
			return {
				agreement: false,
				type: '',
				cdn: this.$cdn,
				isIos: false,
				giveUpData: '',
				area: '',
				school: '',
				schoolId: '',
				isWxSet: true
			}
		},
		onLoad(options) {
			if (options.type) {
				// console.log(options.type);
				this.type = options.type
			}
			if (options.area) {
				this.area = options.area
			}
			if (options.school) {
				this.school = options.school
			}
			if (options.schoolId) {
				this.schoolId = options.schoolId
			}
			// #ifdef H5
			// let search = location.search;
			// let code = search.substring(search.indexOf("?code") + 6, search.indexOf("&state"));
			if (options.code) {
				// common.showToast(window.location.href)
				this.jump(options.code);
				return;
			}
			// #endif
			// #ifdef APP-PLUS
			if (this.systemInfo.platform && this.systemInfo.platform.toLowerCase() === "ios") {
				this.isIos = true;
			}
			this.isWxSet = plus.runtime.isApplicationExist({
				pname: 'com.tencent.mm',
				action: 'weixin://'
			})
			// #endif
		},
		onShow() {
			this.$store.dispatch('stopBluetoothDevicesDiscovery')
			// uni.closeBluetoothAdapter()
		},
		methods: {
			giveUpLogOff() {
				this.$refs.popup.close()
				this.navTo('/pages/auth/account/giveUpLogOff?data=' + this.giveUpData)
			},
			async jump(code, loginType) {
				let param = {
					code
				};
				// #ifdef APP-PLUS
				param.platform = "app";
				// #endif
				// #ifdef H5
				//微信公众平台
				param.platform = "mp";
				// #endif
				if (loginType) {
					param.loginType = loginType;
				}
				// console.log(window.location.href);
				const res = await this.$post('/user/login', param);
				if (res.code === -5) {
					this.$refs.popup.open()
					this.giveUpData = res.data
					return;
				}
				this.$util.msg('登录成功');
				this.$store.commit('setToken', res.data);
				this.$store.dispatch('getUserInfo');
				setTimeout(() => {
					// #ifdef H5
					// console.log(window.location.href);
					this.type = window.location.href.indexOf('receipt') !== -1 ? 'receipt' : this.type
					// #endif
					console.log(this.type);
					if (this.type === 'wx') {
						uni.redirectTo({
							url: "/pages/wx/wx"
						})
					} else if (this.type === 'receipt') {
						if (this.area && this.school) {
							uni.redirectTo({
								url: "/pages/wx/receipt/receipt?school=" + this.school + "&area=" +
									this.area + '&schoolId=' + this.schoolId
							})
						} else {
							uni.redirectTo({
								url: "/pages/wx/receipt/receipt"
							})
						}
					} else {
						if (this.area && this.school) {
							uni.redirectTo({
								url: "/pages/uploadData/uploadData?school=" + this.school + "&area=" +
									this.area
							})
						} else {
							this.back()
						}
					}
				}, 1000)
			},
			async login() {
				// #ifdef H5
				let ua = window.navigator.userAgent.toLowerCase();
				if (ua.indexOf("micromessenger") === -1) {
					if (process.env.NODE_ENV !== 'production') {
						this.jump("zzz");
					} else {
						this.$util.msg("请在小程序、公众号或者APP中打开");
					}
					return;
				}
				// #endif
				if (!this.agreement) {
					this.$util.msg('请阅读并同意用户服务及隐私协议');
					return;
				}
				// #ifdef H5
				if (location.href.indexOf('receipt') !== -1) {
					location.href = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=" +
						"wx0e9b6d33767beeb3" + "&redirect_uri=" +
						encodeURIComponent(location.href) +
						"&response_type=code&scope=snsapi_userinfo&state=receipt#wechat_redirect&connect_redirect=1#wechat_redirect";
				} else {
					location.href = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=" +
						"wx0e9b6d33767beeb3" + "&redirect_uri=" +
						encodeURIComponent(location.href) +
						"&response_type=code&scope=snsapi_userinfo&state=upload#wechat_redirect&connect_redirect=1#wechat_redirect";
				}
				return;
				// #endif
				if (!this.isWxSet) {
					common.showToast("请先下载微信客户端")
					return;
				}

				uni.login({
					provider: 'weixin', //使用微信登录
					onlyAuthorize: true,
					success: async (loginRes) => {
						this.jump(loginRes.code);
					},
					fail(err) {
						console.log(err)
					}
				});
			},
			async loginApple() {
				if (!this.agreement) {
					this.$util.msg('请阅读并同意用户服务及隐私协议');
					return;
				}
				let apple = null
				let auths = {}
				plus.oauth.getServices(async (e) => {
					console.log('getServices', e)
					auths = e
					apple = auths.find((value) => {
						return value.id === 'apple'
					})
					if (apple) {
						await apple.logout()
						uni.login({
							provider: 'apple',
							success: (loginRes) => {
								let identityToken = loginRes.appleInfo.identityToken
								this.jump(identityToken, 'apple')
							},
							fail: (err) => {
								console.log(err);
								// 登录授权失败  
								// err.code错误码参考`授权失败错误码(code)说明`
							}
						});
					}
				})
			},
			//同意协议
			checkAgreement() {
				this.agreement = !this.agreement;
			},
			//打开协议
			navToAgreementDetail(type) {
				this.navTo('/pages/user/agreement/service?id=' + type)
			},
		}
	}
</script>

<style scoped lang='scss'>
	.popup_c {
		width: 509rpx;
		height: 410rpx;
		background: #FFFFFF;
		border-radius: 30rpx;
		padding: 0 60rpx;
		padding-top: 50rpx;
		padding-bottom: 44rpx;
		text-align: center;

		.popup_t {
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #333333;
			line-height: 72rpx;
			padding-bottom: 20rpx;
		}

		.popup_d {
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #969696;
			/* line-height: 72rpx; */
		}

		.popup_b {
			justify-content: space-between;
			margin-top: 65rpx;

			.popup_b_l {
				width: 180rpx;
				height: 80rpx;
				background: rgba(150, 150, 150, 0.1);
				border-radius: 40rpx;
				line-height: 80rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #969696;
			}

			.popup_b_r {
				width: 180rpx;
				height: 80rpx;
				background: #FF712D;
				border-radius: 40rpx;
				line-height: 80rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #FFFFFF;
			}
		}
	}

	.wrapper_btn {
		width: 520rpx;
		height: 100rpx;
		background-repeat: no-repeat;
		background-size: 100% 100%;
		margin: 0 auto;
		text-align: center;
		line-height: 100rpx;
		font-size: 32rpx;
		font-family: PingFang SC;
		font-weight: 500;
		color: #FFFFFF;
		display: flex;
		align-items: center;
		justify-content: center;

		text {
			font-size: 40rpx;
			margin-right: 16rpx;
		}

		&.apple_btn {
			margin-top: 40rpx;
			border: 1px solid #969696;
			border-radius: 50rpx;
			color: #000;
		}

		image {
			margin-right: 10rpx;
			width: 54rpx;
		}
	}

	.app {
		width: 100vw;
		height: 100vh;
		background: #fff;
		display: flex;
		flex-direction: column;
	}

	.reg-wrap {
		padding: 10rpx 60rpx 0;
		font-size: 24rpx;
		color: #999;

		.reg-btn {
			padding: 20rpx 0;
			color: $base-color;
		}
	}

	.logo_container {
		margin-top: 100rpx;
		text-align: center;

		.logo_container_t1 {
			font-size: 28rpx;
			font-family: PingFang SC;
			font-weight: 500;
			color: #939CA8;
			opacity: 0.5;
			margin-top: 31rpx;
			margin-bottom: 20rpx;
		}

		.logo_container_t2 {
			font-size: 48rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #8E91A1;
		}
	}

	.logo {
		width: 160rpx;
		height: 160rpx;
		margin: 0 auto;
	}

	.wrapper {
		margin-top: 150rpx;
		z-index: 90;
		padding-bottom: 40rpx;
	}

	.container {
		padding-top: 200rpx;
		position: relative;
		flex: 1;
		overflow: hidden;
	}

	.back-btn {
		position: absolute;
		top: 30rpx;
		right: 30rpx;
		z-index: 99;
		background: rgba(0, 0, 0, .5);
		width: 60rpx;
		height: 60rpx;
		border-radius: 30rpx;
		align-items: center;
		display: flex;
		justify-content: center;

		.iconfont {
			font-size: 50rpx;
			color: #fff;
		}
	}

	.left-top-sign {
		font-size: 120rpx;
		color: #f8f8f8;
		position: relative;
		left: -12rpx;
	}

	.right-top-sign {
		position: absolute;
		left: -270rpx;
		top: -320rpx;
		border: 100rpx solid $base-color;
		opacity: 0.5;
		border-radius: 50%;
		padding: 180rpx;
	}

	.left-bottom-sign {
		position: absolute;
		right: -270rpx;
		bottom: -320rpx;
		border: 100rpx solid lightskyblue;
		border-radius: 50%;
		padding: 180rpx;
	}

	.welcome {
		position: relative;
		left: 60rpx;
		top: -90rpx;
		font-size: 46rpx;
		color: #555;
		text-shadow: 1px 0px 1px rgba(0, 0, 0, .3);
	}

	.input-content {
		padding: 0 60rpx;
	}

	.input-item {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		padding: 0 30rpx;
		background: #f8f6fc;
		height: 100rpx;
		border-radius: 4px;
		margin-bottom: 50rpx;

		&:last-child {
			margin-bottom: 0;
		}

		.row {
			width: 100%;
		}

		.tit {
			padding-right: 20rpx;
			height: 50rpx;
			line-height: 56rpx;
			color: #999;

			&.tit1 {
				font-size: 30rpx;
			}

			&.tit2 {
				font-size: 34rpx;
			}
		}

		input {
			flex: 1;
			height: 60rpx;
			font-size: 28rpx;
			color: #333;
			width: 100%;
		}
	}

	/* 其他登录方式 */
	.other-wrapper {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-top: 20rpx;
		margin-top: 80rpx;

		.line {
			margin-bottom: 40rpx;

			.tit {
				margin: 0 32rpx;
				font-size: 24rpx;
				color: #606266;
			}

			&:before,
			&:after {
				content: '';
				width: 160rpx;
				height: 0;
				border-top: 1px solid #e0e0e0;
			}
		}

		.item {
			font-size: 24rpx;
			color: #606266;
			background-color: #fff;
			border: 0;

			&:after {
				border: 0;
			}
		}

		.icon {
			width: 90rpx;
			height: 90rpx;
			margin: 0 24rpx 16rpx;
		}
	}

	.agreement {
		position: absolute;
		left: 0;
		bottom: 160rpx;
		z-index: 1;
		width: 750rpx;
		height: 90rpx;
		font-size: 24rpx;
		font-family: PingFang SC;
		font-weight: 400;
		color: #000000;
		line-height: 48rpx;
		text-align: center;

		.iconfont {
			/* font-size: 30rpx; */
			/* color: #ccc; */
			margin-right: 10rpx;
			/* margin-top: 1px; */

			&.active {
				color: #FF6200;
			}
		}

		.tit {
			color: #FF6200;
		}
	}

	.agreement_t {
		justify-content: center;

		.iconfont {
			font-size: 30rpx;
		}
	}
</style>