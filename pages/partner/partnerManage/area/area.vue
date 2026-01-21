<template>
	<view class="area">
		<view class="area_t">
			<view class="integral_t_t w_flex_center">
				<text @click="back()" class="iconfont">&#xe629;</text>
				<view class="integral_t_t_m">我的代理</view>
			</view>
			<view class="area_tt">
				<view class="line1"></view>
				<view class="line2"></view>
				<view @click="navTo('/pages/contest/contest')" class="area_tt_s">
					<view class="area_tt_s_t">
						{{myData.raceCount}}
					</view>
					<view class="area_tt_s_b">
						我的赛事
					</view>
				</view>
				<view class="area_tt_s">
					<view class="area_tt_s_t">
						{{myData.totalCount - myData.raceCount}}
					</view>
					<view class="area_tt_s_b">
						已激活跳绳
					</view>
				</view>
				<view class="area_tt_s">
					<view class="area_tt_s_t">
						{{myData.moneyCount}}
					</view>
					<view class="area_tt_s_b">
						交押金跳绳
					</view>
				</view>
				<view class="area_tt_s">
					<view class="area_tt_s_t">
						{{myData.beforeMonthCount}}
					</view>
					<view class="area_tt_s_b">
						上月交押金跳绳
					</view>
				</view>
			</view>
		</view>
		<view class="area_m_m">
			<view class="area_m_m_t">
				代理区域
			</view>
			<mescroll-uni height="50%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption"
				@up="loadData">
				<view v-for="(item,index) in list" :key="index" class="area_m w_flex_center">
					<view class="area_m_l">
						<text class="iconfont">
							&#xe66f;
						</text>
					</view>
					<view class="area_m_c">
						<view class="area_m_c_t">
							{{item.area}}
						</view>
						<view class="area_m_c_b">
							{{new Date(item.createTime) | friendDate}}
						</view>
					</view>
					<!-- <view class="line"></view> -->
					<view
						@click="navTo('/pages/partner/partnerManage/school/school?area=' + item.area + '&time=' + item.createTime)"
						class="area_m_r">
						去管理
					</view>
				</view>
			</mescroll-uni>
		</view>
		<button @click="navTo('/pages/contest/addContest')" class="area_m_b">
			发布赛事
		</button>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	export default {
		mixins: [MescrollMixin],
		data() {
			return {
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
				myData:{}
			}
		},
		onShow() {
			this.init();
		},
		methods: {
			async init() {
				const res2 = await this.$get('/partner/myData')
				// console.log(res2.data);
				this.myData = res2.data
			},
			async loadData(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
				}
				const res = await this.$get('/partner/myArea', param, {}, () => {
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
		}
	}
</script>

<style lang="scss" scoped>
	.area_m_b{
		width: 690rpx;
		height: 80rpx;
		background: #FF6E2E;
		border-radius: 40rpx;
		margin: 0 auto;
		font-size: 30rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		line-height: 80rpx;
		text-align: center;
		margin-top: 25rpx;
	}
	.area {
		// padding-top: 42rpx;
		background: #F6F6F6;
		height: 100vh;

		.area_m_m {
			background: #FFFFFF;
			border-radius: 30rpx;
			margin: 0 30rpx;

			// padding: 30rpx;
			.area_m_m_t {
				font-size: 32rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				border-bottom: 1px solid #F6F6F6;
				// padding-bottom: 30rpx;
				margin: 30rpx;
				padding: 30rpx 0;
			}
		}

		.area_tt {
			background: #FFFFFF;
			border-radius: 30px;
			// padding: 40rpx;
			margin: 30rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			flex-wrap: wrap;
			text-align: center;
			position: relative;

			.line1 {
				width: 610rpx;
				height: 1rpx;
				background: #FFFFFF;
				border: 1px solid #E4E4E4;
				position: absolute;
				left: 0;
				right: 0;
				bottom: 0;
				top: 0;
				margin: auto;
			}

			.line2 {
				width: 1rpx;
				height: 245rpx;
				background: #FFFFFF;
				border: 1px solid #E4E4E4;
				position: absolute;
				left: 0;
				right: 0;
				bottom: 0;
				top: 0;
				margin: auto;
			}

			.area_tt_s {
				width: 50%;
				height: 50%;
				margin: 45rpx 0;

				.area_tt_s_t {
					font-size: 36rpx;
					font-family: Arial;
					font-weight: bold;
					color: #E10000;
					line-height: 48rpx;
				}

				.area_tt_s_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;
					line-height: 48rpx;
				}
			}
		}

		.area_t {
			width: 100%;
			height: 340rpx;
			background: linear-gradient(233deg, #FFAE26, #FF652F);
			margin-bottom: 220rpx;

			.integral_t_t {
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
				position: relative;
				padding: 0 30rpx;
				padding-top: 70rpx;

				.iconfont {
					position: absolute;
				}

				.integral_t_t_m {
					margin: 0 auto;
				}
			}
		}

		.line {
			width: 1rpx;
			height: 69rpx;
			background: #E2E2E2;
			border-radius: 1rpx;
			margin-left: auto;
			margin-right: 53rpx;
		}

		.area_m_r {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			width: 132rpx;
			height: 50rpx;
			background: #FFFFFF;
			border: 1px solid #FF6E2E;
			border-radius: 25rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #FF6E2E;
			line-height: 48rpx;
			text-align: center;
			margin-left: auto;
		}

		.area_m {
			background: #FFFFFF;
			border-bottom: 1px solid #F6F6F6;
			margin: 0 30rpx;
			margin-top: 40rpx;
			padding-bottom: 40rpx;

			.area_m_l {
				width: 70rpx;
				height: 70rpx;
				background: #FF6E2E;
				border-radius: 50%;
				text-align: center;
				margin-right: 20rpx;

				.iconfont {
					line-height: 70rpx;
					font-size: 40rpx;
					color: #FFFFFF;
				}
			}

			.area_m_c {
				.area_m_c_t {
					font-size: 30rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
				}

				.area_m_c_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #969696;
				}
			}
		}

	}
</style>