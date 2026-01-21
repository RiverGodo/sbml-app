<template>
	<view class="mix-page-header" >
		<view class="content row">
			<view class="btn center" @click="navTo('/pages/notice/notice')">
				<text class="mix-icon icon-xiaoxi"></text>
			</view>
			<view
				class="search-wrap center"
				@click="navTo('/pages/search/search')"
			>
				<text class="mix-icon icon-sousuo"></text>
				<text>输入关键字搜索</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'HomePageHeader'
	}
</script>

<style scoped lang="scss">
	.content{
		width: 100%;
		background-color: #fff;
	}
	.btn{
		height: 40px;
		padding: 10rpx 20rpx;
		position: relative;
		.mix-icon{
			font-size: 40rpx;
			color: #333;
			padding-left: 20rpx;
		}
	}

	.search-wrap{
		flex: 1;
		margin: 20rpx 100rpx 10rpx 20rpx;
		height: 80rpx;
		font-size: 28rpx;
		color: #999;
		border-radius: 100rpx;
		background-color: #f2f2f2;
		
		.icon-sousuo{
			margin-right: 10rpx;
			font-size: 30rpx;
			color: #999;
		}
	}
</style>
