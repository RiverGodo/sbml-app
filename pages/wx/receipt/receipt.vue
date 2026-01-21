<template>
	<view class="rc">
		<view v-if="showPay" class="ud_u">
			<view class="pay">
				<view class="pay_t w_flex_center">
					<view class="pay_t_l">
						保证金充值（可退）
					</view>
					<view class="pay_t_r">
						￥{{money}}元
					</view>
				</view>
				<view class="pay_m w_flex_center">
					<text class="iconfont">&#xe623;</text>
					为确保合规用绳，需缴纳保证金 可随时退回付款账户
				</view>
				<view class="pay_p w_flex_center">
					<text class="iconfont wxicon">
						&#xe65c;
					</text>
					微信支付
					<text class="iconfont righticon">
						&#xe669;
					</text>
				</view>
				<button @click="handlePay()" class="pay_b" type="default">保证金充值</button>
			</view>
		</view>
		<mix-loading v-if='isLoading' />
	</view>
</template>

<script>
	import {
		request
	} from "@/static/js/request";
	import common from "../../../static/js/common";

	export default {
		data() {
			return {
				money: 0,
				showPay: false,
				school: '',
				area: '',
				schoolId: ''
			}
		},
		mounted() {
			this.init();
		},
		onLoad(options) {
			if (options.school && options.area) {
				this.school = options.school
				this.area = options.area
				this.schoolId = options.schoolId
			}
		},
		methods: {
			// async checkUserPay(){
			// 	const res6 = await this.$get('/rope-device/searchUnbindOrder')
			// 	if(res6.data){
			// 		uni.reLaunch({
			// 			url: "/pages/download/app"
			// 		})
			// 	}
			// },
			async init() {
				// this.checkUserPay();
				// const result = await request('/user/session');
				// if (result.data.isLogin) {
				let prams = {
					logint: 'receipt'
				}
				if (this.school && this.area) {
					prams.school = this.school
					prams.area = this.area
					prams.schoolId = this.schoolId
				}
				const res = await this.$get('/rope-device/searchUnbindOrder', prams)
				if (!res.data) {
					this.showPay = true
					// 获取支付信息
					const res4 = await this.$get('/rope-device/getBuyMessage', {
						id: this.schoolId
					})
					this.money = res4.data.money
				} else {
					// //连接成功进入设置用户信息页面
					this.checkUserInfo();
				}
				// } else{
				// 	console.log("un login")
				// }
			},
			async checkUserInfo() {
				if (this.school && this.area) {
					uni.reLaunch({
						url: "/pages/uploadData/uploadData?type=receipt&school=" + this.school + "&area=" +
							this.area
					})
				} else {
					uni.reLaunch({
						url: "/pages/uploadData/uploadData?type=receipt"
					})
				}
			},
			async handlePay() {
				// #ifdef MP-WEIXIN
				const res = await this.$post('/rope-device/payRope', {
					payWay: 0,
					schoolId: this.schoolId
				})
				let orderInfo = {
					"timeStamp": String(res.data.timestamp),
					"nonceStr": res.data.nonceStr,
					"package": 'prepay_id=' + res.data.prepayId,
					"signType": 'MD5',
					"paySign": res.data.sign,
					"provider": 'wxpay'
				}
				var that = this
				uni.requestPayment({
					...orderInfo,
					success: function(e) {
						console.log('success:' + JSON.stringify(e));
						if (e.errMsg === "requestPayment:ok") {
							//已支付
							// uni.reLaunch({
							// 	url:"/pages/uploadData/uploadData?type=receipt"
							// })
							that.checkUserInfo()
						} else {
							//未支付
							common.showToast('您已取消支付');
						}
					},
					fail: function(err2) {
						console.log('fail:' + JSON.stringify(err2));
					}
				});
				// #endif
				// #ifdef H5
				this.onBridgeReady();
				// #endif
				// #ifdef APP-PLUS
				common.showToast('请到小程序进行支付');
				// #endif
			},
			async onBridgeReady() {
				const res = await this.$post('/rope-device/payRope', {
					payWay: 0,
					platform: 'mp',
					schoolId: this.schoolId
				})
				// console.log(res);
				let data = res.data
				let param = {
					"appId": data.appId, //公众号名称，由商户传入
					"timeStamp": data.timestamp, //时间戳，自1970年以来的秒数
					"nonceStr": data.nonceStr, //随机串
					"package": "prepay_id=" + data.prepayId,
					"signType": "RSA", //微信签名方式：
					"paySign": data.sign //微信签名
				}
				console.log(param);
				var that = this;
				this.isLoading = true;
				WeixinJSBridge.invoke(
					'getBrandWCPayRequest', param,
					(res) => {
						if (res.err_msg == "get_brand_wcpay_request:ok") {
							common.showToast('支付成功');
							this.isLoading = false;
							setTimeout(() => {
								that.checkUserInfo()
							}, 1000)
						} else {
							console.log('支付失败', res);
							common.showToast('支付失败');
							this.isLoading = false;
						}
					});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.ud_u {
		.pay {
			position: fixed;
			bottom: 0;
			left: 0;
			right: 0;
			width: 100%;
			margin: auto;
			background: #FFFFFF;
			border-radius: 40rpx 40rpx 0rpx 0rpx;
			padding: 0 30rpx;
			padding-top: 53rpx;
			padding-bottom: 30rpx;

			.pay_b {
				width: 690rpx;
				height: 80rpx;
				background: #FF6E2E;
				border-radius: 40rpx;
				margin-bottom: 30rpx;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				line-height: 80rpx;
				text-align: center;
			}

			.pay_p {
				border: 1px solid #E1E1E1;
				border-radius: 40rpx;
				padding: 20rpx 42rpx;
				margin-bottom: 48rpx;

				.wxicon {
					font-size: 50rpx;
					margin-right: 18rpx;
					font-weight: normal;
					color: #01CF79;
				}

				font-size: 28rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #000000;

				.righticon {
					margin-left: auto;
					font-size: 41rpx;
					color: #FF6B2E;
				}

				// line-height: 56rpx;
			}

			.pay_m {
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #000000;
				line-height: 56rpx;
				margin-bottom: 80rpx;

				text {
					font-size: 90rpx;
					color: #409eff;
					margin-right: 26rpx;
					font-weight: normal;
				}
			}

			.pay_t {
				justify-content: space-between;
				padding-bottom: 75rpx;

				.pay_t_l {
					font-size: 32rpx;
					font-family: PingFang SC;
					font-weight: bold;
					color: #000000;
					// line-height: 80rpx;
				}

				.pay_t_r {
					font-size: 36rpx;
					font-family: PingFang SC;
					font-weight: bold;
					color: #F30A0A;
					// line-height: 56rpx;
				}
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
</style>