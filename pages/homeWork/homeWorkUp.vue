<template>
	<view class="hwu">
		<view class="hwu_m">
			<mescroll-uni height="94%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption"
				@up="loadData">
				<view v-for="(item,index) of list" :key="index" class="hwu_m_s w_flex_center">
					<view class="hwu_m_s_l">
						<view class="hwu_m_s_l_t">
							{{item.name}}
						</view>
						<view class="hwu_m_s_l_b">
							作业内容：{{item.num}}/{{item.seconds}}秒</br>
							完成时间：{{item.overTime}}
						</view>
					</view>
					<view v-if="item.hadPost" class="hwu_m_s_a">
						已提交
					</view>
					<button v-else @click="hanleUpload(item.id)" class="hwu_m_s_r" type="default">
						提交
					</button>
				</view>
			</mescroll-uni>
		</view>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import common from "../../static/js/common";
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
			refresh() {
				this.mescroll && this.mescroll.resetUpScroll(false)
			},
			async hanleUpload(id) {
				const res2 = await this.$post('/job/post', {
					id: uni.getStorageSync('historyValue'),
					jobId: id,
					uuid: this.$store.state.device.uuid
				})
				common.showToast("上传成功")
				this.refresh()
			},
			async loadData(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
					uuid: this.$store.state.device.uuid
				}
				const res = await this.$get('/job/list', param, {}, () => {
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
	.hwu {
		width: 100vw;
		min-height: 100vh;
		background: #F6F6F6;
		padding: 40rpx 0;

		.hwu_m_s {
			width: 690rpx;
			height: 228rpx;
			background: #FFFFFF;
			border-radius: 20rpx;
			margin: 0 auto;
			margin-bottom: 32rpx;
			padding: 0 40rpx;
			justify-content: space-between;

			.hwu_m_s_l {
				.hwu_m_s_l_t {
					font-size: 32rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-bottom: 33rpx;
				}

				.hwu_m_s_l_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					line-height: 48rpx;
				}
			}
			.hwu_m_s_a{
				font-size: 24rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FF6E2E;
			}
			.hwu_m_s_r {
				width: 133rpx;
				height: 60rpx;
				background: #FF6E2E;
				border-radius: 30rpx;
				font-size: 24rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				line-height: 60rpx;
			}
		}
	}
</style>