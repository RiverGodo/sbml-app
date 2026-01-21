<template>
	<view class="pro">
		<view v-if="type" :style="'background-image: url('+ backImg +');'" class="pro_t w_flex_center">
			<view class="pro_t_l">
				<view class="pro_t_l_1">
					我的收益
				</view>
				<view class="pro_t_l_2">
					<text>¥</text>{{balance.cash}}
				</view>
				<!-- 	<view class="pro_t_l_3">
					收益明细 <text class="iconfont">&#xe601;</text>
				</view> -->
				<view @click="navTo('/pages/user/withdrawal/withdrawLog?moneyType=' + type)" class="pro_t_l_3">
					提现记录 <text class="iconfont">&#xe601;</text>
				</view>
			</view>
			<view @click="navTo('/pages/user/withdrawal/withdrawal')"
				:style="'background-image: url('+ btnBackImg +');'" class="pro_t_r">
				立即提现
			</view>
		</view>
		<view v-else :style="'background-image: url('+ backImg +');'" class="pro_t w_flex_center">
			<view class="pro_t_l">
				<view class="pro_t_l_1">
					{{type === 0? "我的积分": "我的余额"}}
				</view>
				<view class="pro_t_l_2">
					{{balance.points}}<text>积分</text>
				</view>
				<view @click="navTo('/pages/user/withdrawal/withdrawLog?moneyType=' + type)" class="pro_t_l_3">
					提现记录 <text class="iconfont">&#xe601;</text>
				</view>
			</view>
		</view>
		<view class="pro_m">
			<view class="pro_m_t">收益流水</view>
			<view class="pro_m_l">
				<mescroll-uni height="64%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption"
					@up="loadData">
					<view v-for="(item,index) in list" :key="index" class="id_m_l_s w_flex_center">
						<view class="id_m_l_s_l">
							<view class="id_m_l_s_l_t">
								{{item.note}}
							</view>
							<view class="id_m_l_s_l_b">
								交易时间：{{new Date(item.createTime).getTime() | friendDate() }}
							</view>
						</view>
						<view class="id_m_l_s_r">
							<text v-if="Number(item.usable) > 0">+</text>{{item.usable}}
							<view class="bb">
								<text v-if="type === 0">健康宝:</text>
								<text v-else>余额:</text>{{item.latestUsable}}
							</view>
						</view>
					</view>
				</mescroll-uni>
			</view>
		</view>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	export default {
		mixins: [MescrollMixin],
		data() {
			return {
				backImg: this.$cdn + '/static/property.png',
				btnBackImg: this.$cdn + '/static/property-btn.png',
				upOption: {
					page: {
						size: 10
					},
					noMoreSize: 1,
					textNoMore: "我也是有底线的~",
					empty: {
						icon: '/static/images/empty/default.png'
					},
				},
				list: [],
				balance: {},
				type: 0
			}
		},
		onLoad(options) {
			this.initUser();
			this.type = options.type * 1;
			if (this.type === 0) {
				uni.setNavigationBarTitle({
					title: "健康宝明细"
				})
			} else {
				uni.setNavigationBarTitle({
					title: "资产明细"
				})
			}
		},
		methods: {
			refresh() {
				this.mescroll && this.mescroll.resetUpScroll(false)
			},
			async loadData(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
				}
				// if (this.type === 1) {
				// 	param.isPartner = true;
				// }
				const res = await this.$get("/wallet/" + (this.type === 0 ? "listPointsLog" : "listMoneyLog"),
					param, {}, () => {
						this.mescroll.endErr()
					});
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				this.total = totalSize;
				if (e.num === 1) this.list = [];
				this.list = this.list.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			},
			async initUser() {
				const res2 = await this.$get('/wallet/balance')
				this.balance = res2.data
			},
		}
	}
</script>

<style lang="scss" scoped>
	.pro_m {
		background: #FFFFFF;
		margin: 0 30rpx;
		margin-top: 32rpx;
		border-radius: 20rpx;
		padding: 32rpx 0;

		.pro_m_t {
			font-size: 30rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			margin: 0 30rpx;
			margin-bottom: 40rpx;
		}

		.id_m_l_s {
			margin: 0 30rpx;
			justify-content: space-between;
			padding-bottom: 30rpx;
			margin-top: 40rpx;
			border-bottom: 1px solid #EEEEEE;

			.id_m_l_s_r {
				padding-right: 13rpx;
				text-align: right;
				font-size: 28rpx;
				font-family: Arial;
				font-weight: bold;
				color: #FF712D;

				.bb {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					margin-top: 16rpx;
				}
			}

			.id_m_l_s_l {
				padding-left: 8rpx;

				.id_m_l_s_l_t {
					font-size: 28rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-bottom: 17rpx;
				}

				.id_m_l_s_l_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
				}
			}
		}
	}

	.pro {
		background: #F6F6F6;
		padding: 32rpx 0;
	}

	.pro_t {
		background-size: 100% 100%;
		background-repeat: no-repeat;
		width: 690rpx;
		height: 300rpx;
		margin: 0 auto;
		justify-content: space-between;
		padding: 0 40rpx;
	}

	.pro_t_l {
		.pro_t_l_1 {
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
		}

		.pro_t_l_2 {
			font-size: 60rpx;
			font-family: Arial;
			font-weight: bold;
			color: #FFFFFF;
			margin-top: 30rpx;
			margin-bottom: 40rpx;

			text {
				font-size: 26rpx;
			}
		}

		.pro_t_l_3 {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #FFFFFF;
		}
	}

	.pro_t_r {
		background-size: 100% 100%;
		background-repeat: no-repeat;
		width: 197rpx;
		height: 80rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #DF882F;
	}
</style>