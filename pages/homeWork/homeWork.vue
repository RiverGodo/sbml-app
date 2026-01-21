<template>
	<view class="hw">
		<mescroll-uni height="94%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption"
			@up="loadData">
			<view v-for="(item,index) of list" :key="index" class="hw_l">
				<view class="hw_l_s">
					<view class="hw_l_s_t w_flex_center">
						{{item.name}}
						<view class="hw_l_s_t_b">
							{{item.jobStatusStr}}
						</view>
					</view>
					<view class="hw_l_s_m">
						作业内容：{{item.num}}/{{item.seconds}}秒 </br>
						完成时间：{{item.overTime}}
					</view>
					<view @click="navTo('/pages/homeWork/homeWorkDetial?id=' + item.id , {login:true})"
						class="hw_l_s_b">
						详情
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
	.hw {
		width: 100vw;
		min-height: 100vh;
		background: #F6F6F6;
		padding-top: 40rpx;
		padding-bottom: 40rpx;

		.hw_l_s {
			background: #FFFFFF;
			border-radius: 20rpx;
			margin: 0 30rpx;
			margin-bottom: 40rpx;
			padding: 40rpx;
			padding-bottom: 13rpx;

			.hw_l_s_t {
				font-size: 32rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				line-height: 48rpx;

				.hw_l_s_t_b {
					width: 91rpx;
					height: 41rpx;
					background: #FFF3EC;
					border: 1px solid #FE7831;
					border-radius: 4rpx;
					font-size: 24rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FE7831;
					line-height: 41rpx;
					text-align: center;
					margin-left: 17rpx;
				}
			}

			.hw_l_s_m {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				line-height: 48rpx;
				margin-top: 27rpx;
				border-bottom: 1px solid rgba(150, 150, 150, 0.2);
				padding-bottom: 46rpx;

			}

			.hw_l_s_b {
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
				margin-top: 14rpx;
				margin-left: auto;
			}
		}
	}
</style>