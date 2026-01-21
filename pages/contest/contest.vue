<template>
	<view class="contest">
		<view class="c_m">
			<mescroll-uni height="94%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption"
				@up="loadData">
				<view v-for="(item,index) of list" :key="index" class="c_m_s">
					<view class="c_m_s_t w_flex_center">
						{{item.name}}
						<view class="c_m_s_t_r">
							{{item.statusStr}}
						</view>
					</view>
					<view class="c_m_s_m">
						竞赛区域：{{item.area}}</br>
						比赛时间：{{item.raceBeginTime}}至{{item.raceEndTime}}
					</view>
					<view v-if="item.isDel" class="c_m_s_b">
						已删除
					</view>
					<view @click="handleDel(item.id)" v-else class="c_m_s_b">
						删除赛事
					</view>
				</view>
			</mescroll-uni>
		</view>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import common from '../../static/js/common';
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
		onShow() {
			this.refresh()
		},
		methods: {
			async loadData(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
				}
				const res = await this.$get('/partner/raceList', param, {}, () => {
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
			async handleDel(id) {
				var that = this
				uni.showModal({
					title: '提示',
					content: '确定删除赛事？',
					success: async function(res) {
						if (res.confirm) {
							const res2 = await that.$post('/partner/delRace', {
								id: id
							})
							common.showToast('删除成功')
							that.refresh()
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				})

			},
			refresh() {
				this.mescroll && this.mescroll.resetUpScroll(false)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.contest {
		min-height: 100vh;
		background: #F6F6F6;
		padding: 42rpx 0;

		.c_m_s {
			width: 690rpx;
			// height: 301rpx;
			background: #FFFFFF;
			border-radius: 20rpx;
			margin: 0 auto;
			margin-bottom: 40rpx;
			padding: 40rpx;
			padding-bottom: 20rpx;
			.c_m_s_t {
				font-size: 32rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				line-height: 48rpx;
			}

			.c_m_s_m {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				line-height: 48rpx;
				margin-top: 30rpx;
				border-bottom: 1px solid rgba(150, 150, 150, 0.1);
				padding-bottom: 16rpx;
			}

			.c_m_s_t_r {
				width: 90rpx;
				height: 40rpx;
				background: #FFF3EC;
				border: 1px solid #FE7831;
				border-radius: 4rpx;
				font-size: 24rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FE7831;
				line-height: 40rpx;
				text-align: center;
				margin-left: 13rpx;
			}

			.c_m_s_b {
				width: 144rpx;
				height: 51rpx;
				border: 1px solid #FF6E2E;
				border-radius: 25rpx;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FF7234;
				line-height: 48rpx;
				text-align: center;
				margin-left: auto;
				// margin: 14rpx 0;
				margin-top: 14rpx;
			}
		}
	}
</style>