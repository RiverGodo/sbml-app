<template>
	<view class="app">
		<mescroll-uni
			ref="mescrollRef" 
			@init="mescrollInit" 
			:top="0" 
			@down="downCallback" 
			:up="upOption" 
			@up="loadDataList"
		>
			<view class="notice-item" v-for="(item, index) in dataList" :key="index">
				<text class="time">{{ item.createTime }}</text>
				<view class="content">
					<text class="title">{{ item.name }}</text>
					<view v-if="item.image" class="img-wrapper">
						<image class="pic" :src="cdn + item.image" mode="aspectFill"></image>
					</view>
					<view class="introduce-wrap" :class="{'has-pic': item.image}">
						<text class="introduce">{{ item.content }}</text>
					</view>
					<view class="bot b-t" @click="navToDetai(item)">
						<text>查看详情</text>
						<text class="mix-icon icon-you"></text>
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
				cdn: this.$cdn,
				dataList: [],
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
			}
		},
		methods: {
			//加载列表
			async loadDataList(e){
				const res = await this.$get('/notice/getList', {
					currentPage: e.num,
					pageSize: e.size,
				}, {}, () => {
					this.mescroll.endErr()
				});
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				this.total = totalSize;
				if (e.num === 1) this.dataList = [];
				this.dataList = this.dataList.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			},
			navToDetai(item){
				this.navTo('/pages/public/article?param=' + JSON.stringify({
					url: '/notice/getDetail',
					data: {
						id: item.id
					}
				}))
			},
		}
	}
</script>

<style>
	page{
		background-color: #f7f7f7;
	}
</style>
<style lang='scss'>
	.app {
		padding-bottom: 30rpx;
	}

	.notice-item {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.time {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 80rpx;
		padding-top: 10rpx;
		font-size: 26rpx;
		color: #7d7d7d;
	}

	.content {
		width: 710rpx;
		padding: 0 24rpx;
		background-color: #fff;
		border-radius: 12rpx;
	}

	.title {
		display: flex;
		align-items: center;
		height: 90rpx;
		font-size: 32rpx;
		color: #303133;
		font-weight: 700;
	}

	.img-wrapper {
		width: 100%;
		height: 280rpx;
		margin-bottom: 16rpx;
		position: relative;
	}

	.pic {
		display: block;
		width: 100%;
		height: 100%;
		border-radius: 6rpx;
	}
	.introduce-wrap{
		padding-bottom: 20rpx;
		
		.introduce {
			font-size: 28rpx;
			color: #606266;
			line-height: 40rpx;
			display: -webkit-box;
			-webkit-box-orient: vertical;
			-webkit-line-clamp: 3;
			overflow: hidden;
		}
		&.has-pic .introduce{
			-webkit-line-clamp: 2;
		}
	}

	.bot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 80rpx;
		font-size: 24rpx;
		color: #707070;
		position: relative;
	}

	.icon-you {
		font-size: 24rpx;
	}
</style>
