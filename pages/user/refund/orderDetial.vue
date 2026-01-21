<template>
	<view class="rd" v-if="data.ropeDeviceData">
		<view :style="'background-image: url('+ backImg +');'" class="rd_t">
			<view class="integral_t_t w_flex_center">
				<text @click="back()" class="iconfont">&#xe629;</text>
				<view class="integral_t_t_m">订单详情</view>
			</view>
		</view>
		<view class="move">
			<view class="rd_s" v-if="(data.status !== 0 || data.backReason) && data.mode === 0">
				<view class="rd_s1">
					{{data.statusStr}}
				</view>
				<view class="rd_s2" v-if="data.status === 1">
					请耐心等待工作人员处理
				</view>
				<view class="rd_s2" v-if="data.status === 2">
					如有疑问，请联系客服处理
				</view>
				<view class="rd_s2" v-if="data.status === 0">
					退款已被取消，请查看退款信息详情
				</view>
				<view class="rd_s_m">
					<view class="rd_s_m_t w_flex_center">
						<view class="cycle active"></view>
						<view class="line active"></view>
						<view class="cycle active"></view>
						<view class="line" :class="data.status !== 1? 'active': ''"></view>
						<view class="cycle" :class="data.status !== 1? 'active': ''"></view>
					</view>
					<view class="rd_s_m_b w_flex_center">
						<view class="rd_s_m_b_s">提交申请</view>
						<view class="rd_s_m_b_s">平台处理</view>
						<view class="rd_s_m_b_s" v-if="data.backReason">退款驳回</view>
						<view class="rd_s_m_b_s" v-else>退款成功</view>
					</view>
				</view>
			</view>
			<view class="rd_t_m">
				<view class="rd_t_m_t w_flex_center">
					<image :src="cdn + data.ropeDeviceData.headImg" mode="widthFix" />
					<view class="rd_t_m_t_r">
						<view class="rd_t_m_t_r_t">
							{{data.ropeDeviceData.name || "用户姓名"}}
						</view>
						<view class="rd_t_m_t_r_b">
							跳绳ID：{{data.ropeDeviceData.uuid}}
						</view>
					</view>
				</view>
				<view class="rd_t_m_b">
					<view class="rd_t_m_b_s">
						<text>地区：</text>
						<text
							v-if="data.ropeDeviceData.district">{{data.ropeDeviceData.province + " "+ data.ropeDeviceData.city + " "+ data.ropeDeviceData.district}}</text>
						<text v-else>暂未设置</text>
					</view>
					<view class="rd_t_m_b_s">
						<text>学校：</text>
						<text v-if="data.ropeDeviceData.school">{{data.ropeDeviceData.school}}</text>
						<text v-else>暂未设置</text>
					</view>
					<view class="rd_t_m_b_s">
						<text>班级：</text>
						<text
							v-if="data.ropeDeviceData.classes">{{data.ropeDeviceData.grade + " " + data.ropeDeviceData.classes}}</text>
						<text v-else>暂未设置</text>
					</view>
				</view>
			</view>
			<view v-if="data.mode === 0" class="rd_m">
				<view class="rd_m_t">订单信息</view>
				<view class="rd_m_m">
					<view class="rd_m_m_s w_flex_center">
						<view class="rd_m_m_s_l">
							订单号:
						</view>
						<view class="rd_m_m_s_r">
							{{data.orderNo}}
						</view>
					</view>
					<view class="rd_m_m_s w_flex_center">
						<view class="rd_m_m_s_l">
							商品名称：
						</view>
						<view class="rd_m_m_s_r">
							神比孖良智慧跳绳
						</view>
					</view>
					<view class="rd_m_m_s w_flex_center">
						<view class="rd_m_m_s_l">
							支付时间：
						</view>
						<view class="rd_m_m_s_r">
							{{new Date(data.createTime) | friendDate}}
						</view>
					</view>
					<view class="rd_m_m_s w_flex_center">
						<view class="rd_m_m_s_l">
							支付方式：
						</view>
						<view class="rd_m_m_s_r">
							{{data.payWayStr}}
						</view>
					</view>
					<view class="rd_m_m_s w_flex_center">
						<view class="rd_m_m_s_l">
							商品总额：
						</view>
						<view class="rd_m_m_s_r">
							{{data.money}}元
						</view>
					</view>
				</view>
				<view class="rd_m_b">
					订单总额：<text style="font-size: 26rpx;">￥</text><text>{{data.money}}</text>
				</view>
			</view>
			<view class="rd_m rd_m2" v-if="data.status !== 0 || data.backReason">
				<view class="rd_m_t">退款信息</view>
				<view class="rd_m_m">
					<view v-if="data.status !==0">
						<view class="rd_m_m_s w_flex_center">
							<view class="rd_m_m_s_l">
								退款状态：
							</view>
							<view class="rd_m_m_s_r">
								{{data.statusStr}}
							</view>
						</view>
						<view class="rd_m_m_s w_flex_center" v-if="data.refundWayStr">
							<view class="rd_m_m_s_l">
								退款方式：
							</view>
							<view class="rd_m_m_s_r">
								{{data.refundWayStr}}
							</view>
						</view>
						<view class="rd_m_m_s w_flex_center" v-if="data.refundWay === 1">
							<view class="rd_m_m_s_l">
								退款卡号：
							</view>
							<view class="rd_m_m_s_r">
								{{bank}}
							</view>
						</view>
						<view class="rd_m_m_s w_flex_center" v-if="data.refundNo">
							<view class="rd_m_m_s_l">
								退款单号：
							</view>
							<view class="rd_m_m_s_r">
								{{data.refundNo}}
							</view>
						</view>
						<view class="rd_m_m_s w_flex_center" v-if="data.refundTime">
							<view class="rd_m_m_s_l">
								退款时间：
							</view>
							<view class="rd_m_m_s_r">
								{{new Date(data.refundTime) | friendDate}}
							</view>
						</view>
						<view class="rd_m_m_s w_flex_center">
							<view class="rd_m_m_s_l">
								退款发起时间：
							</view>
							<view class="rd_m_m_s_r">
								{{new Date(data.refundPostTime) | friendDate}}
							</view>
						</view>
						<view class="rd_m_m_s w_flex_center">
							<view class="rd_m_m_s_l">
								退款理由：
							</view>
							<view class="rd_m_m_s_r">
								{{data.refundReason}}
							</view>
						</view>
					</view>
					<view class="rd_m_m_s w_flex_center" v-if="data.backReason">
						<view class="rd_m_m_s_l">
							退款撤销原因：
						</view>
						<view class="rd_m_m_s_r">
							{{data.backReason}}
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="bottom-fill"></view>
		<view v-if="data.status === 0 && data.mode === 0" @click="handleOpen" class="rd_b">
			退款申请
		</view>
		<view v-if="data.status === 1 && data.isLock === false" @click="$refs.popup.open()" class="rd_b">
			取消退款
		</view>
		<uni-popup ref="popup" type="center">
			<view :style="'background-image: url('+ backImg2 +');'" class="popup_m_confirm">
				<view class="popup_m_b w_flex_center">
					<view @click="$refs.popup.close()" class="popup_m_b_l">
						取消
					</view>
					<view class="popup_m_b_r" @click="cancelRefund">
						确定
					</view>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="reasonPopup" type="bottom">
			<view class="popup_m">
				<view class="popup_m_t">申请原因</view>
				<view class="popup_m_m">
					<view class="popup_m_m_s">
						<radio-group @change="onChange">
							<view class="od_radio">
								<text>产品破坏</text>
								<radio color="#FC5C39" value="产品破坏"></radio>
							</view>
							<view class="od_radio">
								<text>不想使用</text>
								<radio color="#FC5C39" value="不想使用"></radio>
							</view>
							<view class="od_radio">
								<text>不会使用</text>
								<radio color="#FC5C39" value="不会使用"></radio>
							</view>
							<view class="od_radio">
								<text>无理由退款</text>
								<radio color="#FC5C39" value="无理由退款"></radio>
							</view>
							<view class="od_radio">
								<text>其他原因</text>
								<radio color="#FC5C39" value="其他原因"></radio>
							</view>
						</radio-group>
					</view>
					<view @click="navTo('/pages/user/withdrawal/cardList')" class="popup_m_m_c w_flex_center">
						<view class="popup_m_m_c_l">
							退回账户
						</view>
						<view class="popup_m_m_c_r">
							{{cardName}}
						</view>
					</view>
				</view>
				<view class="popup_m_b" @click="refund">提 交</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				cdn: this.$cdn,
				backImg: this.$cdn + '/static/ropeDetial.png',
				backImg2: this.$cdn + '/static/orderDetial.png',
				items: [{
					timeStr: '1'
				}],
				reason: '',
				data: {},
				cardName: ''
			}
		},
		computed: {
			bank() {
				let bank = this.data.refundBank.split("|")[3]
				return bank.substring(0, 5) + "***" + bank.substring(bank.length - 4);
			}
		},
		onLoad(options) {
			this.id = options.id;
			this.getData();
		},
		onShow() {
			this.getCardData();
		},
		methods: {
			handleOpen() {
				if (this.cardName) {
					this.$refs.reasonPopup.open()
				} else {
					uni.showModal({
						title: "温馨提示",
						content: "您尚未绑定银行卡，前往绑定？",
						confirmColor: "#FC5C39",
						success: (res) => {
							if (res.confirm) {
								this.navTo("/pages/user/withdrawal/bindCard");
							}
						}
					})
				}
			},
			onChange(e) {
				this.reason = e.detail.value;
			},
			async getData() {
				let res = await this.$get("/rope-device/myRopeBuyMsg", {
					id: this.id
				})
				this.data = res.data;
			},
			async getCardData() {
				const res2 = await this.$get('/user-bank/get')
				if (res2.data) {
					this.cardName = res2.data.name + '(' + res2.data.number.slice(res2.data.number.length - 4, res2.data
						.number
						.length) + ')'
				} else {
					this.cardName = ''
				}
			},
			async refund() {
				if (!this.reason) {
					this.$util.msg("请选择理由");
					return;
				}
				let res = await this.$post("/rope-device/refund", {
					id: this.id,
					reason: this.reason
				})
				if (res.code === -2) {
					uni.showModal({
						title: '温馨提示',
						content: res.msg,
						confirmColor: "#FC5C39",
						success: (res) => {
							if (res.confirm) {
								this.navTo("/pages/user/withdrawal/bindCard");
							}
						}
					});
					return;
				}
				this.$refs.reasonPopup.close();
				this.$util.msg("操作成功，请耐心等待审核");
				setTimeout(() => {
					this.getData();
				}, 1000)
			},
			async cancelRefund() {
				let res = await this.$post("/rope-device/cancelRefund", {
					id: this.id
				})
				this.$refs.popup.close();
				this.$util.msg("操作成功");
				setTimeout(() => {
					this.getData();
				}, 1000)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.popup_m_m_c {
		width: 691rpx;
		height: 81rpx;
		border: 1px solid #E2E2E2;
		border-radius: 20rpx;
		justify-content: space-between;
		padding: 0 30rpx;

		.popup_m_m_c_l {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
		}

		.popup_m_m_c_r {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
		}
	}

	.popup_m {
		background: #FFFFFF;
		border-radius: 30rpx 30rpx 0 0;
		padding: 0 20rpx;
		// padding-top: 48rpx;
		padding-bottom: 8rpx;

		.popup_m_t {
			font-size: 28rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;
			// line-height: 80rpx;
			margin-bottom: 76rpx;
			text-align: center;
			padding-top: 38rpx;
		}

		.popup_m_d {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			margin-bottom: 47rpx;
			margin-left: 10rpx;
		}

		.popup_m_m {
			margin-left: 10rpx;
		}

		.popup_m_b {
			width: 710rpx;
			height: 79rpx;
			background: #FF6E2E;
			border-radius: 39rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			line-height: 79rpx;
			text-align: center;
			margin-top: 56rpx;
		}

		.od_radio {
			margin-bottom: 39rpx;
			width: 100%;
			display: flex;

			text {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
				// margin-left: 22rpx;
				margin-right: auto;
			}
		}
	}

	.move {
		margin-top: -240rpx;
		height: 78vh;
		overflow: auto;
		max-height: 78vh;
	}

	.bottom-fill {
		height: 90rpx;
	}

	.popup_m_confirm {
		width: 460rpx;
		height: 407rpx;
		background-repeat: no-repeat;
		background-size: 100% 100%;
		position: relative;

		.popup_m_b {
			position: absolute;
			bottom: 45rpx;
			left: 0;
			right: 0;
			margin: auto;
			width: 100%;
			justify-content: center;

			.popup_m_b_l {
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

			.popup_m_b_r {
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

	.rd_s {
		background: #FFFFFF;
		border-radius: 20rpx;
		margin: 0 30rpx;
		margin-top: 60rpx;
		padding: 41rpx 58rpx 42rpx 38rpx;

		.rd_s1 {
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			margin-bottom: 24rpx;
		}

		.rd_s2 {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			margin-bottom: 50rpx;
		}

		.rd_s_m {
			.rd_s_m_t {
				justify-content: space-between;
				margin: 0 62rpx;
				margin-bottom: 36rpx;

				.cycle {
					width: 21rpx;
					height: 21rpx;
					border-radius: 50%;
					border: 1px solid #ccc;

					&.active {
						border: 1px solid #FF6E2E;
						background: #FF6E2E;
					}
				}

				.line {
					width: 200rpx;
					height: 1rpx;
					background: #FF6E2E;
					border: 1px solid #ccc;

					&.active {
						border: 1px solid #FF6E2E;
					}
				}
			}

			.rd_s_m_b {
				justify-content: space-between;
				margin: 0 22rpx;

				.rd_s_m_b_s {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;
				}
			}
		}
	}

	.rd_t_m_b {
		margin-top: 48rpx;

		.rd_t_m_b_s {
			text {
				color: #969696;
			}

			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			line-height: 60rpx;
		}
	}

	.rd_t_m_t_r {
		flex: 1;
		font-size: 28rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		line-height: 48rpx;

		.rd_t_m_t_r_t {
			color: #000000;
		}

		.rd_t_m_t_r_b {
			word-break: break-all;
			font-size: 26rpx;
			color: #969696;
			font-weight: normal;
		}
	}

	.rd_t_m_t {
		display: flex;
		border-bottom: 1px solid #E1E1E1;
		padding-bottom: 41rpx;

		image {
			width: 120rpx;
			height: 120rpx;
			border-radius: 50%;
			margin-right: 30rpx;
		}
	}

	.rd_t_m {
		margin: 0 30rpx;
		margin-top: 30rpx;
		background: #FFFFFF;
		border-radius: 20rpx;
		padding-top: 43rpx;
		padding-left: 41rpx;
		padding-bottom: 52rpx;
		padding-right: 60rpx;


	}

	.rd {
		min-height: 100vh;
		background: #F6F6F6;
		padding-bottom: 34rpx;
	}

	.rd_m {
		background: #FFFFFF;
		border-radius: 20rpx;
		margin: 0 30rpx;
		margin-top: 30rpx;
		padding-top: 33rpx;
		padding-left: 50rpx;
		padding-bottom: 31rpx;
		padding-right: 60rpx;

		.rd_m_t {
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			// line-height: 48rpx;
			margin-bottom: 41rpx;
		}

		.rd_m_b {
			text-align: right;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			// line-height: 60rpx;
			margin-top: 28rpx;

			text {
				font-size: 36rpx;
				color: #FF0000;
			}
		}

		.rd_m_m {
			border-bottom: 1px solid #E1E1E1;
			padding-bottom: 38rpx;

			.rd_m_m_s {
				justify-content: space-between;

				// margin-bottom: 20rpx;
				.rd_m_m_s_l {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					line-height: 60rpx;
				}

				.rd_m_m_s_r {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;
					line-height: 60rpx;
				}
			}
		}
	}

	.rd_b {
		position: fixed;
		bottom: 20rpx;
		left: 30rpx;
		width: 690rpx;
		height: 81rpx;
		background: #FF6E2E;
		border: 1px solid #E1E1E1;
		border-radius: 40rpx;
		font-size: 28rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #FFFFFF;
		line-height: 81rpx;
		text-align: center;
		margin: 0 auto;
		margin-top: 21rpx;
	}

	.rd_t {
		height: 454rpx;
		width: 100%;
		background-repeat: no-repeat;
		background-size: 100% 100%;
	}

	.rd_m2 {
		margin-top: 27rpx;

		.rd_m_m {
			border: none;
			padding-bottom: 0;
		}
	}

	.integral_t_t {
		font-size: 36rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		position: relative;
		margin: 0 30rpx;
		padding-top: 100rpx;

		.iconfont {
			position: absolute;
		}

		.integral_t_t_m {
			margin: 0 auto;
		}
	}
</style>