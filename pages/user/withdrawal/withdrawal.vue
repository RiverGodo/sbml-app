<template>
	<view class="ww">
		<view class="ww_t">
			<view class="integral_t_t w_flex_center">
				<text @click="back()" class="iconfont">&#xe629;</text>
				<view class="integral_t_t_m">提现</view>
				<view @click="navTo('/pages/user/withdrawal/withdrawLog?moneyType=' + moneyType)"
					class="integral_t_t_r">提现记录</view>
			</view>
			<view class="ww_t_m">
				<view v-if="isProxy" class="ww_t_m1">
					可提现金额（元）
				</view>
				<view v-else class="ww_t_m1">
					我的健康宝（1积分=1分钱）
				</view>
				<view class="ww_t_m2">
					{{balance}}
				</view>
			</view>
			<view class="ww_t_b">
				<view v-if="isProxy" class="ww_t_b_t">
					提现金额
				</view>
				<view v-if="!isProxy && frozenCash == 0" class="ww_t_b_t">
					<text>平台冻结积分：7900 </text> <text>可提现积分{{balance}}</text>
				</view>
				<view class="ww_t_b_m w_flex_center">
					<text v-if="isProxy">¥</text>
					<input type="number" v-model="price" />
					<view @click="price = balance" class="ww_t_b_m_r">
						全部提现
					</view>
				</view>
				<view v-if="!isProxy" class="ww_c">
					{{price ? price : 0}}积分可提现{{fomatePrice(price)}}元
				</view>
				<view @click="navTo('/pages/user/withdrawal/cardList')" class="ww_t_b_b w_flex_center">
					<view class="ww_t_b_b_l">卡类型</view>
					<view class="ww_t_b_b_r">{{name}}<text class="iconfont">&#xe601;</text></view>
				</view>
			</view>
			<view class="ww_code w_flex_center">
				<input type="number" v-model="code" placeholder="请输入验证码" />
				<mix-code class="mixcode" />
			</view>
			<view v-if="!isProxy && frozenCash != 0" class="ww_w">注释：因为有保证金79元，所以冻结您{{frozenCash}}积分。</view>
			<view @click="handleReCash()" class="ww_t_button">
				申请提现
			</view>
		</view>
	</view>
</template>

<script>
	import common from '@/static/js/common.js';
	export default {
		data() {
			return {
				name: '',
				balance: 0,
				price: '',
				isProxy: '',
				moneyType: '',
				code: '',
				frozenCash: ''
			}
		},
		onShow() {
			this.init()
		},
		methods: {
			fomatePrice(point){
				let prices = ''
				prices = point / 100
				return prices
			},
			async init() {
				const res = await this.$get('/user-bank/get')
				if (res.data) {
					this.name = res.data.name + '(' + res.data.number.slice(res.data.number.length - 4, res.data.number
						.length) + ')'
				} else {
					this.name = ''
				}

				const res3 = await this.$get('/user/isProxy')
				this.isProxy = res3.data
				this.moneyType = res3.data ? 1 : 0

				const res2 = await this.$get('/withdraw-log/withdrawParams', {
					moneyType: this.moneyType
				})
				this.balance = res2.data.cash
				this.frozenCash = res2.data.frozenCash
				if (!this.isProxy) {
					uni.setNavigationBarTitle({
						title: "积分提现"
					})
				}
			},
			async handleReCash() {
				if (!this.price) {
					common.showToast('请输入提现金额')
					return
				}

				if (Number(this.price) < 0) {
					common.showToast('提现金额必须大于0')
					return
				}

				if (this.name) {
					// this.navTo('/pages/user/withdrawal/cash?amount=' + Number(this.price))
					if (this.code) {
						const res4 = await this.$post('/withdraw-log/withdraw', {
							code: this.code,
							amount: this.price,
							moneyType: this.moneyType
						})
						common.showToast('提现成功');
						this.price = ''
						this.code = ''
						this.navTo('/pages/user/withdrawal/withdrawLog?moneyType=' + this.moneyType)
						// this.init();
					} else {
						common.showToast('请输入验证码')
						return
					}

				} else {
					this.navTo('/pages/user/withdrawal/bindCard')
				}

			}
		}
	}
</script>

<style lang="scss" scoped>
	.mixcode {
		padding: 30rpx 20rpx;
		border-radius: 20rpx;
	}

	.integral_t_t_r {
		font-size: 26rpx;
		position: absolute;
		right: 0;
	}
	.ww_c{
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #969696;
		margin-top: 20rpx;
	}
	.ww_code {
		// width: 100%;
		justify-content: space-between;
		// border-bottom: 1px solid rgba(172, 172, 172, 0.3);
		padding: 0 30rpx;
		padding-top: 20rpx;
		padding-bottom: 20rpx;
		background: #FFFFFF;
		border-radius: 20rpx;
		margin: 0 30rpx;
		margin-top: 30rpx;
	}

	.ww_w {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #969696;
		// line-height: 34rpx;
		text-align: center;
		margin-top: 29rpx;
	}

	.ww_t_button {
		background: #FF712D;
		border-radius: 40rpx;
		margin: 0 30rpx;
		font-size: 28rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		text-align: center;
		padding: 26rpx 0;
		margin-top: 66rpx;
	}

	.ww_t_b {
		background: #FFFFFF;
		border-radius: 20rpx;
		margin: 0 30rpx;
		margin-top: 52rpx;
		padding: 30rpx;

		.ww_t_b_t {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			margin-bottom: 72rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
		}

		.ww_t_b_m {
			border-bottom: 1px solid rgba(172, 172, 172, 0.3);
			padding-bottom: 40rpx;

			text {
				font-size: 48rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
				margin-right: 30rpx;
				margin-top: 10rpx;
			}

			input {
				font-size: 58rpx;
				color: #FF712D;
				width: 400rpx;
			}

			.ww_t_b_m_r {
				margin-left: auto;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FF712D;
			}
		}

		.ww_t_b_b {
			justify-content: space-between;
			margin-top: 36rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
		}
	}

	.ww {
		height: 100vh;
		background: #F6F6F6;
	}

	.ww_t {
		width: 100%;
		height: 476rpx;
		background: linear-gradient(1deg, #FFAE26, #FF652F);
		border-radius: 0 0 10% 10%;

		.ww_t_m {
			margin: 0 30rpx;
			margin-top: 76rpx;

			.ww_t_m1 {
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				text-shadow: 0rpx 5rpx 9rpx rgba(255, 113, 45, 0.6);
				margin-bottom: 30rpx;
			}

			.ww_t_m2 {
				font-size: 80rpx;
				font-family: Arial;
				font-weight: normal;
				color: #FFFFFF;
				text-shadow: 0rpx 5rpx 9rpx rgba(255, 113, 45, 0.6);
			}
		}
	}

	.integral_t_t {
		font-size: 36rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		position: relative;
		margin: 0 30rpx;
		padding-top: 70rpx;

		.iconfont {
			position: absolute;
		}

		.integral_t_t_m {
			margin: 0 auto;
		}
	}
</style>