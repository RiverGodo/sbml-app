<template>
	<view class="id">
		<view :style="'background-image: url('+ backImg +');'" class="id_t">
			<view class="integral_t_t w_flex_center">
				<text @click="back()" class="iconfont">&#xe629;</text>
				<view class="integral_t_t_m">健康宝明细</view>
			</view>
			<view class="id_t2">
				<view class="id_t2_t">
					我的积分
				</view>
				<view class="id_t2_b">
					880060
				</view>
			</view>
			<view class="id_m">
				<view class="id_m_t w_flex_center">
					<view class="id_m_t_s active">
						健康宝收入明细
					</view>
					<view class="id_m_t_s">
						健康宝支出明细
					</view>
				</view>
				<view class="id_m_l">
					<mescroll-uni height="69%" :bottombar="false" ref="mescrollRef" @init="mescrollInit"
						@down="downCallback" @up="loadDataList" :up="upOption">
						<view v-for="(item,index) in 20" :key="index" class="id_m_l_s w_flex_center">
							<view class="id_m_l_s_l">
								<view class="id_m_l_s_l_t">
									高性能电磁炉
								</view>
								<view class="id_m_l_s_l_b">
									兑换时间：2023-3-10 18:60
								</view>
							</view>
							<view class="id_m_l_s_r">
								-1000
							</view>
						</view>
					</mescroll-uni>
				</view>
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
				backImg: this.$cdn + '/static/integral-back2.png',
				upOption: {
					page: {
						size: 10
					},
					noMoreSize: 1,
					textNoMore: "我也是有底线的~",
					empty: {
						icon: '/static/images/empty/default.png'
					},
				}
			}
		},
		methods: {
			async loadDataList(e) {
				this.mescroll.endBySize(1, 1);
			},
		}
	}
</script>

<style lang="scss" scoped>
	.id {
		background: #F6F6F6;
		height: 100vh;
	}

	.id_m_l {
		.id_m_l_s {
			margin: 0 30rpx;
			justify-content: space-between;
			padding-bottom: 30rpx;
			margin-top: 40rpx;
			border-bottom: 1px solid #EEEEEE;

			.id_m_l_s_r {
				padding-right: 13rpx;
				font-size: 28rpx;
				font-family: Arial;
				font-weight: bold;
				color: #FF712D;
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

	.id_m_t {
		text-align: center;

		.id_m_t_s {
			width: 50%;
			padding: 30rpx 0;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			border-bottom: 1px solid #EEEEEE;
		}

		.active {
			color: #FF712D;
			border-bottom: 1px solid #FF712D;
		}
	}

	.id_t {
		background-repeat: no-repeat;
		background-size: 100% 100%;
		width: 100%;
		height: 474.3rpx;
		padding: 0 30rpx;
		padding-top: 70rpx;

		.id_m {
			background: #FFFFFF;
			border-radius: 20rpx;
		}

		.id_t2 {
			margin-top: 76rpx;
			margin-bottom: 54rpx;

			.id_t2_t {
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				text-shadow: 0rpx 5rpx 9rpx rgba(255, 113, 45, 0.6);
				margin-bottom: 31rpx;
			}

			.id_t2_b {
				font-size: 80rpx;
				font-family: Arial;
				font-weight: normal;
				color: #FFFFFF;
				text-shadow: 0rpx 5rpx 9rpx rgba(255, 113, 45, 0.6);
			}
		}

		.integral_t_t {
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			position: relative;

			.iconfont {
				position: absolute;
			}

			.integral_t_t_m {
				margin: 0 auto;
			}
		}
	}
</style>