<template>
	<view class="al">
		<mescroll-uni height="96%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption"
			@up="loadData">
			<view v-for="(item,index) in list" :key="index" class="al_l">
				<view class="al_l_t w_flex_start">
					<view class="al_l_t_l">
						<text class="iconfont">
							&#xe66f;
						</text>
					</view>
					<view class="al_l_t_l_c">
						<view class="al_l_t_l_c_t">
							{{item.area}}
						</view>
						<view class="al_l_t_l_c_b">
							{{new Date(item.createTime).getTime() | friendDate('Y-m-d H:i')}}
						</view>
					</view>
					<view class="al_l_t_l_r">
						{{item.phone}}
					</view>
				</view>
				<view class="al_l_b w_flex_center">
					<view class="al_l_b_l">
						{{item.reviewStatusStr}}
					</view>
					<view v-if="item.backReason" class="al_l_b_r">
						<text>原因：</text>{{item.backReason}}
					</view>
				</view>
			</view>
		</mescroll-uni>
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
				list: []
			}
		},
		methods: {
			async loadData(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
				}
				const res = await this.$get('/partner/records', param, {}, () => {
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
	// page {
	// 	background: #F6F6F6;
	// }
	.al{
		padding-top: 40rpx;
		background: #F6F6F6;
	}
	.al_l {
		background: #FFFFFF;
		margin: 0 30rpx;
		border-radius: 30rpx;
		margin-bottom: 40rpx;
		padding: 30rpx;

		.al_l_b {
			justify-content: space-between;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			// line-height: 48rpx;
			margin-top: 24rpx;

			text {
				color: #969696;
			}
		}

		.al_l_t {
			border-bottom: 1px solid #E2E2E2;
			padding-bottom: 35rpx;

			.al_l_t_l {
				width: 90rpx;
				height: 90rpx;
				background: #FF6E2E;
				border-radius: 50%;
				text-align: center;
				margin-right: 30rpx;

				.iconfont {
					color: #FFFFFF;
					line-height: 90rpx;
					font-size: 50rpx;
				}
			}

			.al_l_t_l_c {
				.al_l_t_l_c_t {
					font-size: 30rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-bottom: 28rpx;
				}

				.al_l_t_l_c_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;
				}
			}

			.al_l_t_l_r {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				line-height: 48rpx;
				margin-left: auto;
			}
		}
	}
</style>