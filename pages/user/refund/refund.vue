<template>
	<view class="refund">
		<view class="refund_l">
			<mescroll-uni height="90%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption" @up="loadData">
				<view @click="navTo('/pages/user/refund/orderDetial?id=' + item.id)" v-for="(item,index) in list"
					:key="item.id" class="refund_l_s w_flex_center">
					<image :src="cdn + item.ropeDeviceData.headImg" mode="widthFix" />
					<view class="refund_l_s_c">
						<view class="refund_l_s_c_t">
							{{item.ropeDeviceData.name || '用户姓名'}}
						</view>
						<view class="refund_l_s_c_b">
							跳绳ID：{{item.uuid || '未绑定'}}
						</view>
					</view>
					<view class="refund_l_s_d">
						{{item.statusStr}}
					</view>
				</view>
			</mescroll-uni>
		</view>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";

	export default {
		mixins: [MescrollMixin],
		data() {
			return {
				cdn: this.$cdn,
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
				const res = await this.$get('/rope-device/myRopes', param, {}, () => {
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
	.refund {
		.refund_l_s_d {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			margin-left: auto;
			width: 150rpx;
			height: 60rpx;
			text-align: center;
			line-height: 60rpx;
		}

		// height: 94vh;
		min-height: 94vh;
		background: #F6F6F6;

		.refund_l {
			// display: flex;
			padding-top: 30rpx;
			padding-bottom: 10rpx;
			
			.refund_l_s {
				background: #FFFFFF;
				border-radius: 20rpx;
				margin: 0 30rpx;
				padding: 30rpx;
				// width: 100%;
				margin-bottom: 30rpx;

				image {
					width: 120rpx;
					height: 120rpx;
					border-radius: 50%;
					margin-right: 30rpx;
				}

				.refund_l_s_c {
					flex: 1;

					.refund_l_s_c_t {
						font-size: 28rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #000000;
						line-height: 48rpx;
					}

					.refund_l_s_c_b {
						word-break: break-all;
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						// font-weight: bold;
						color: #969696;
						line-height: 48rpx;
					}
				}

				.refund_l_s_r {
					margin-left: auto;
					width: 150rpx;
					height: 60rpx;
					background: #FF6E2E;
					border-radius: 30rpx;
					text-align: center;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FFFFFF;
					line-height: 60rpx;
				}
			}
		}
	}
</style>