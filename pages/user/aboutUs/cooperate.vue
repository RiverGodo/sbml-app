<template>
	<view class="cooperate">
		<view class="cooperate_m ">
			<view class="cooperate_m_m w_flex_center">
				<view class="cooperate_m_l">
					联系人
				</view>
				<view class="cooperate_m_r">
					Mr张
				</view>
			</view>
			<view class="cooperate_m_m w_flex_center">
				<view class="cooperate_m_l">
					联系电话
				</view>
				<view class="cooperate_m_r">
					400-9888-9999
				</view>
			</view>
			<view style="margin-bottom: 0;" class="cooperate_m_m w_flex_center">
				<view class="cooperate_m_l">
					电子邮箱
				</view>
				<view class="cooperate_m_r">
					aa@sina.com
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			
		}
	}
</script>

<style lang="scss" scoped>
	.cooperate{
		background: #F6F6F6;
		height: 94vh;
		.cooperate_m{
			padding: 68rpx 0;
			padding-top: 68rpx;
			padding-left: 37rpx;
			padding-right: 57rpx;
			width: 100%;
			background: #FFFFFF;
		}
		.cooperate_m_m{
			justify-content: space-between;
			margin-bottom: 60rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
		}
	}
</style>
