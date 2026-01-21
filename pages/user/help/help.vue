<template>
	<view class="cooperate">
		<view class="cooperate_m">
			<view v-for="(item,index) in recodList" :key="index" @click="navTo('/pages/user/agreement/service?id=' + item.id)" class="cooperate_m_m w_flex_center">
				<view class="cooperate_m_l">
					{{item.name}}
				</view>
				<text class="iconfont">&#xe601;</text>
			</view>
		</view>
		<view class="cooperate_b w_flex_center">
		<!-- 	<view @click="$util.msg('敬请期待')" class="cooperate_b_l">
				<text class="iconfont">&#xec5f;</text>
				联系客服
			</view> -->
			<view @click="navTo('/pages/user/help/feedback')" class="cooperate_b_l">
				<text class="iconfont">&#xe628;</text>
				意见反馈
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				recodList:[]
			}
		},
		created() {
			this.init()
		},
		methods: {
			async init() {
				const res = await this.$get('/notice/questions')
				// console.log(res)
				this.recodList = res.data.records
			}
		}
	}
</script>

<style lang="scss" scoped>
	.cooperate_b {
		position: fixed;
		bottom: 0;
		width: 100%;
		left: 0;
		right: 0;
		justify-content: space-around;
		background: #FFFFFF;
		padding: 10rpx 0;

		.cooperate_b_l {
			width: 341rpx;
			height: 81rpx;
			background: #FFFFFF;
			border: 1px solid #E1E1E1;
			border-radius: 40rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			line-height: 81rpx;
			text-align: center;

			.iconfont {
				font-size: 30rpx;
				padding-right: 11rpx;
			}
		}
	}

	.cooperate {
		background: #F6F6F6;
		height: 94vh;

		.cooperate_m {
			padding: 68rpx 0;
			// padding-top: 68rpx;
			padding-left: 37rpx;
			padding-right: 57rpx;
			padding-bottom: 1rpx;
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