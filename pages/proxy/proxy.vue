<template>
	<view class="proxy">
		<view class="proxy_t">
			<view class="integral_t_t w_flex_center">
				<text @click="back()" class="iconfont">&#xe629;</text>
				<view class="integral_t_t_m">我的收益</view>
			</view>
			<view class="proxy_h w_flex_center">
				<image :src="$cdn + userInfo.headImg"></image>
				<view class="proxy_h_c">
					<view class="proxy_h_c_t">{{userInfo.nickName}}</view>
					<view class="proxy_h_c_b">收益起始日:{{partnerData.beginDate}}</view>
				</view>
				<view class="proxy_h_r">
					{{partnerData.role}}
				</view>
			</view>
			<view class="proxy_t_b w_flex_center">
				<view class="proxy_t_b_s">
					<view class="proxy_t_b_s_t">
						{{partnerData.day}}天
					</view>
					<view class="proxy_t_b_s_b">
						收益天数
					</view>
				</view>
				<view class="line"></view>
				<view class="proxy_t_b_s">
					<view class="proxy_t_b_s_t">
						{{partnerData.totalAward}}元
					</view>
					<view class="proxy_t_b_s_b">
						历史收益总额                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               
					</view>
				</view>
				<view class="line"></view>
				<view class="proxy_t_b_s">
					<view class="proxy_t_b_s_t">
						{{partnerData.yesterdayAward}}元
					</view>
					<view class="proxy_t_b_s_b">
						昨日收益总额
					</view>
				</view>
			</view>
		</view>
		<view class="proxy_m">
			<view :style="'background-image: url('+ backImg +');'" class="proxy_m_t w_flex_center">
				<view class="proxy_m_t_s">
					日期
				</view>
				<view class="proxy_m_t_s">
					类别
				</view>
				<view class="proxy_m_t_s">
					收益值
				</view>
			</view>
			<view class="proxy_m_m">
				<mescroll-uni height="58%" :bottombar="false" ref="mescrollRef" @init="mescrollInit"
					@down="downCallback" @up="loadDataList" :up="upOption">
					<view v-for="(item,index) in dataList" :key="index" class="proxy_m_m_s w_flex_center">
						<view class="proxy_m_m_s_l">
							{{item.createTime}}
						</view>
						<view class="proxy_m_m_s_c">
							{{item.note}}
						</view>
						<view class="proxy_m_m_s_r">
							{{item.usable}}<text v-if="item.type === 0">元</text><text v-else>积分</text>
						</view>
					</view>
				</mescroll-uni>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex'
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	export default {
		mixins: [MescrollMixin],
		computed: {
			...mapState(['userInfo'])
		},
		data() {
			return {
				backImg: this.$cdn + '/static/home-top.png',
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
				partnerData:{},
				dataList:[]
			}
		},
		created() {
			this.init();
		},
		methods: {
			async init(){
				const res2 = await this.$get('/wallet/partnerData')
				this.partnerData = res2.data
			},
			async loadDataList(e) {
				const res = await this.$get('/wallet/listMoneyLog', {
					currentPage: e.num,
					pageSize: e.size,
					isPartner:true
				}, {}, () => {
					this.mescroll.endErr()
				});
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				this.total = totalSize;
				if (e.num === 1) this.dataList = [];
				this.dataList = this.dataList.concat(curPageData);
				// console.log(this.dataList);
				this.mescroll.endBySize(curPageLen, totalSize);
			},
		}
	}
</script>

<style lang="scss" scoped>
	.proxy_m_t_s {
		width: 150rpx;
		text-align: center;
	}

	.proxy_m_m_s {
		justify-content: space-around;
		margin-bottom: 51rpx;

		.proxy_m_m_s_l {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			// line-height: 48rpx;
			width: 150rpx;
			text-align: center;
		}

		.proxy_m_m_s_c {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			// line-height: 48rpx;
			width: 150rpx;
			text-align: center;
		}

		.proxy_m_m_s_r {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #EC0000;
			// line-height: 48rpx;
			width: 150rpx;
			text-align: center;
		}
	}

	.proxy_m {
		margin: 0 30rpx;
		margin-top: 120rpx;
		background: #FFFFFF;
		border-radius: 20rpx;
		overflow: hidden;

		.proxy_m_t {
			justify-content: space-around;
			padding: 30rpx 0;
			background-repeat: no-repeat;
			background-size: 100% 100%;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			// line-height: 48rpx;
		}
	}

	.proxy_t_b {
		background: #FFFFFF;
		border-radius: 20rpx;
		margin: 0 30rpx;
		text-align: center;
		justify-content: space-between;
		padding: 50rpx 70rpx;
		margin-top: 50rpx;

		.proxy_t_b_s_t {
			font-size: 28rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #FF6B2E;
			// line-height: 15rpx;
			margin-bottom: 20rpx;
		}

		.proxy_t_b_s_b {
			font-size: 20rpx;
			font-family: PingFang SC;
			font-weight: 400;
			color: #231F1F;
			// line-height: 15rpx;
		}

		.line {
			width: 1rpx;
			height: 70rpx;
			border: 1px solid rgba(150, 150, 150, 0.2);
		}
	}

	.proxy {
		min-height: 100vh;
		background: #F6F6F6;

		.proxy_t {
			width: 100%;
			height: 454rpx;
			background: linear-gradient(233deg, #FFAE26, #FF652F);

			.proxy_h {
				margin-left: 30rpx;
				margin-top: 70rpx;

				// justify-content: space-between;
				image {
					width: 130rpx;
					height: 130rpx;
					border-radius: 50%;
					margin-right: 30rpx;
				}

				.proxy_h_c {
					.proxy_h_c_t {
						font-size: 32rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #FFFFFF;
						// line-height: 35rpx;
						opacity: 0.9;
						margin-bottom: 28rpx;
					}

					.proxy_h_c_b {
						font-size: 26rpx;
						font-family: PingFang SC;
						font-weight: 400;
						color: #FFFFFF;
						// line-height: 15rpx;
					}
				}

				.proxy_h_r {
					margin-left: auto;
					width: 191rpx;
					height: 60rpx;
					background: #FFFFFF;
					border-radius: 30rpx 0 0 30rpx;
					font-size: 26rpx;
					font-family: PingFang SC;
					font-weight: 500;
					color: #FF6B2E;
					line-height: 60rpx;
					text-align: center;
				}
			}
		}
	}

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
</style>