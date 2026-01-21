<template>
	<view class="_main_box">
		<mescroll-uni ref="mescrollRef" :bottombar="false" :up="upOption" height="98%" @down="downCallback"
			@init="mescrollInit" @up="loadDataList">
			<view class="_ad_item_box" v-for="(item,index) in list" :key="index" @click="checkDetails(item)">
				<view class="_ad_item_details">
					<text class="_title_text _uni_ellipsis_1">{{item.adName}}</text>
					<text class="_hint_text _uni_ellipsis_1">广告时段：{{item.timeDesc}}</text>
					<text class="_hint_text _uni_ellipsis_1">广告地区：{{item.area}}</text>
				</view>

				<view v-if="index % 2 == 0" class="_button _background_single">详情</view>
				<view v-else class="_button _background_both">详情</view>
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
				type: 1, //广告列表类型 1用户 2代理
				list: [],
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

		onLoad(options) {
			this.type = options.type;
			this.type = 2;
		},
		methods: {
			async loadDataList(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
				}

				var url = '';
				if (this.type == 1) { //用户
					url = '/ad/userAdList'
				} else if (this.type == 2) { //代理
					url = '/ad/proxyAdList'
				}

				const res = await this.$get(url, param, {
					showLoading: true
				}, () => {
					console.log('请求失败！')

					this.mescroll.endErr()
				});
				if (res != null && res.data != null) {

					let curPageData = res.data.records;
					let curPageLen = curPageData.length;
					let totalSize = res.data.total;
					//设置列表数据
					if (e.num === 1) this.list = [];
					this.list = this.list.concat(curPageData);
					this.mescroll.endBySize(curPageLen, totalSize);
				}
			},

			//查看详情
			checkDetails(item) {
				this.navTo('/pages/advertising/adProfitDetail?adId=' + item.adId + "&type=" + this.type + "&adTime=" + item
					.timeDesc +
					'&area=' + item.area);
			}
		}
	}
</script>
<style>
	page {
		background-color: #F6F6F6;
	}
</style>
<style scoped lang="scss">
	._main_box {
		padding: 0rpx 30rpx;
		margin-top: 5rpx;
		._ad_item_box {
			width: 100%;
			background: #FFFFFF;
			border-radius: 20rpx;
			padding: 30rpx;
			display: flex;
			flex-direction: row;
			align-items: center;
			margin-top: 30rpx;

			._ad_item_details {
				display: flex;
				flex-direction: column;

				._title_text {
					font-size: 32rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-bottom: 10rpx;
				}

				._hint_text {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					margin-top: 16rpx;
				}
			}

			._button {
				border-radius: 30rpx;
				width: 126rpx;
				height: 60rpx;
				display: flex;
				flex-shrink: 0;
				align-items: center;
				margin-left: auto;
				justify-content: center;
			}
		}
	}

	._uni_ellipsis_1 {
		// 显示两行，超过的省略号
		display: -webkit-box;
		overflow: hidden;
		text-overflow: ellipsis;
		word-wrap: break-word;
		white-space: normal !important;
		-webkit-line-clamp: 1;
		-webkit-box-orient: vertical;
	}

	._background_single {
		color: #FF6F2E;
		background: #FFF3E1;
	}

	._background_both {
		background: #E1FFE2;
		color: #15B500
	}
</style>