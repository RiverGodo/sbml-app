<template>
	<view class="cd">
		<view class="cd_l">
			<mescroll-uni height="94%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption"
				@up="loadData">
				<view v-for="(item,index) of list" :key="index" class="cd_l_s w_flex_center">
					<view class="cd_l_s_l">
						<view class="cd_l_s_l_t">
							{{item.total}}
						</view>
						<view v-if="item.type === 0" class="cd_l_s_l_b">
							计数模式
						</view>
						<view v-if="item.type === 1" class="cd_l_s_l_b">
							计时模式
						</view>
						<view v-if="item.type === 2" class="cd_l_s_l_b">
							自由模式
						</view>
					</view>
					<view class="line"></view>
					<view class="cd_l_s_m">
						<view class="cd_l_s_m_t">
							用时：{{item.seconds}}秒
						</view>
						<view class="cd_l_s_m_b">
							{{item.createTime}}
						</view>
					</view>
					<view class="cd_l_s_r">
						上传成功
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
			}
		},
		methods: {
			async loadData(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
					uuid: this.$store.state.device.uuid
				}
				const res = await this.$get('/rope-device/listCloudRopeLog', param, {}, () => {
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

<style scoped lang="scss">
	.cd {
		width: 100vw;
		min-height: 100vh;
		background: #F6F6F6;
		padding: 50rpx 0;

		.line {
			width: 1rpx;
			height: 70rpx;
			border: 1px solid rgba(150, 150, 150, 0.2);
			margin-left: 32rpx;
			margin-right: 28rpx;
		}

		.cd_l_s {
			// width: 690rpx;
			height: 160rpx;
			background: #FFFFFF;
			border-radius: 20rpx;
			margin: 0 30rpx;
			margin-bottom: 30rpx;
			padding-left: 34rpx;
			padding-right: 52rpx;

			.cd_l_s_l {
				text-align: center;

				.cd_l_s_l_t {
					font-size: 36rpx;
					font-family: Arial;
					font-weight: bold;
					color: #000000;
					margin-bottom: 14rpx;
				}

				.cd_l_s_l_b {
					font-size: 22rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
				}
			}

			.cd_l_s_m {
				.cd_l_s_m_t {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-bottom: 20rpx;
				}

				.cd_l_s_m_b {
					font-size: 22rpx;
					font-family: Arial;
					font-weight: 400;
					color: #969696;
				}
			}

			.cd_l_s_r {
				margin-left: auto;
				font-size: 22rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
			}
		}
	}
</style>