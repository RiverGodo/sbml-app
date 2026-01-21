<template>
	<view @click="navTo('/pages/tabbarSbml/ai?type=switch')" class="ai">
		<text class="iconfont">&#xec5f;</text>
	</view>
</template>

<script>
	export default {
		name:'fload-ai',
		data() {
			return {
				
			}
		},
		methods: {
			
		}
	}
</script>

<style lang="scss" scoped>
	.ai{
		border: 1px solid #ddd;
		border-radius: 50%;
		width: 100rpx;
		height: 100rpx;
		position: fixed;
		right: 20rpx;
		bottom: 200rpx;
		z-index: 9999;
		text-align: center;
		display: flex;
		justify-content: center;
		align-items: center;
		background: #fff;
		.iconfont{
			font-size: 50rpx;
		}
	}
</style>
