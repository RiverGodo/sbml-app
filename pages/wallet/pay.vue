<template>
	<view class="app column">
		<view class="price-wrapper center column">
			<text>支付金额</text>
			<text class="price">{{ money | price(2) }}</text>
		</view>

		<view class="cell row b-b" @click="checkType('wxpay')">
			<image class="icon" :src="'/static/images/icon/wxpay.png'"></image>
			<view class="column fill">
				<text class="tit">微信支付</text>
			</view>
			<text v-if="curType === 'wxpay'" class="mix-icon icon-xuanzhong"></text>
		</view>
		<mix-button ref="confirmBtn" text="确认支付" marginTop="80rpx" @onConfirm="confirm"></mix-button>
		<!-- 支付成功面板 -->
		<success-modal ref="successModal" :price="money" @onConfirm="successCallback"></success-modal>

		<mix-loading v-if="isLoading" :mask="true"></mix-loading>
	</view>
</template>

<script>
	import successModal from './components/success-modal.vue'
	export default {
		components: {
			successModal
		},
		data() {
			return {
				curType: 'wxpay',
				money: 0,
				wxAppId: '',
				data: {

				}
			}
		},
		async onLoad(options) {
			console.log(options);
			this.data = options;
			var code = options.code;
			const res = await this.$get('/order/getOrder', {
				ids: this.data.ids
			})
			this.money = res.data.money;
			this.wxAppId = res.data.wxAppId;
			if (code) {
				const res2 = await this.$post('/order/getOrderInfo', {
					ids: this.data.ids,
					payWay: 0,
					code,
				})
				this.onBridgeReady(res2);
			}
		},
		methods: {
			successCallback() {
				this.navTo('/pages/order/list')
			},
			confirm() {
				this.$util.throttle(() => {
					this.payByUnipay();
				})
			},
			onBridgeReady(res) {
				let data = res.data;
				let param = {
					"appId": data.appId, //公众号名称，由商户传入     
					"timeStamp": data.timeStamp, //时间戳，自1970年以来的秒数     
					"nonceStr": data.nonceStr, //随机串     
					"package": "prepay_id=" + data.prepayId,
					"signType": "RSA", //微信签名方式：     
					"paySign": data.paySign //微信签名 
				}
				WeixinJSBridge.invoke(
					'getBrandWCPayRequest', param,
					(res) => {
						if (res.err_msg == "get_brand_wcpay_request:ok") {
							uni.redirectTo({
								url: '/pages/order/list?current=0'
							})
						}
					});
			},
			//unipay
			async payByUnipay() {
				if (typeof WeixinJSBridge == "undefined") {
					const res3 = await this.$post('/order/getOrderInfo', {
						ids: this.data.ids,
						payWay: 0
					})
					console.log(res3);
					const payParams = {
						provider: this.curType,
						orderInfo: {
							appid: res3.data.appId, // 微信开放平台 - 应用 - AppId，注意和微信小程序、公众号 AppId 可能不一致
							noncestr: res3.data.nonceStr, // 随机字符串
							package: "Sign=WXPay", // 固定值
							partnerid: res3.data.partnerId, // 微信支付商户号
							prepayid: res3.data.prepayId, // 统一下单订单号 
							timestamp: res3.data.timestamp, // 时间戳（单位：秒）
							sign: res3.data.sign // 签名，这里用的 MD5/RSA 签名
						},
						success: e => {
							this.$refs.confirmBtn.death();
							this.$refs.successModal.open();
						},
						fail: err => {
							this.$refs.confirmBtn.stop();
							if (err.errMsg.indexOf('取消') > -1 || err.errMsg.indexOf('cancel') > 1 || err.errMsg
								.indexOf('-2') > -1) {
								this.$util.msg('取消支付');
							} else {
								this.$util.msg('支付遇到错误，请稍候重试');
								console.log(err);
							}
						}
					};
					console.log(payParams);
					uni.requestPayment(payParams);
				} else {
					var url = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=" + this.wxAppId +
						"&redirect_uri=" +
						encodeURIComponent(location.origin + location.pathname + "?ids=" + this.data.ids +
							"&sourcePage=" + this.data.sourcePage) +
						"&response_type=code&scope=snsapi_base&state=STATE#wechat_redirect&connect_redirect=1#wechat_redirect";
					location.href = url;
				}


			},
			//统一支付成功回调
			//选择支付方式
			checkType(type) {
				this.curType = type;
			},
		}
	}
</script>

<style scoped lang="scss">
	.app {
		padding: 0 80rpx;
		align-items: center;

		/deep/ {
			.mix-btn-content {
				width: 560rpx;
			}
		}
	}

	.price-wrapper {
		background-color: #fff;
		height: 260rpx;
		font-size: 28rpx;
		color: #909399;

		.price {
			font-size: 56rpx;
			color: #333;
			margin-top: 20rpx;
			font-weight: 600;

			&:before {
				content: '￥';
				font-size: 40rpx;
			}
		}
	}

	.cell {
		width: 100%;
		height: 124rpx;

		.icon {
			width: 44rpx;
			height: 44rpx;
			margin-right: 32rpx;
		}

		.tit {
			flex: 1;
			font-size: 30rpx;
			color: #333;
			font-weight: 700;
		}

		.tip {
			margin-top: 14rpx;
			font-size: 24rpx;
			color: #999;
		}

		.icon-xuanzhong {
			font-size: 36rpx;
			color: $base-color;
		}
	}
</style>