<template>
	<view class="cooperate">
		<view class="cooperate_m ">
			<view @click="navToAgreementDetail(9)" class="cooperate_m_m w_flex_center">
				<view class="cooperate_m_l">
					服务协议
				</view>
				<text class="iconfont">&#xe601;</text>
			</view>
			<view @click="navToAgreementDetail(10)" style="margin-bottom: 0;" class="cooperate_m_m w_flex_center">
				<view class="cooperate_m_l">
					隐私政策
				</view>
				<text class="iconfont">&#xe601;</text>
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
			//打开协议
			navToAgreementDetail(type) {
				this.navTo('/pages/user/agreement/service?id=' + type)
			},
		}
	}
</script>

<style lang="scss" scoped>
	.cooperate {
		background: #F6F6F6;
		height: 94vh;

		.cooperate_m {
			padding: 68rpx 0;
			padding-top: 68rpx;
			padding-left: 37rpx;
			padding-right: 57rpx;
			width: 100%;
			background: #FFFFFF;
		}

		.cooperate_m_m {
			justify-content: space-between;
			margin-bottom: 60rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
		}
	}
</style>