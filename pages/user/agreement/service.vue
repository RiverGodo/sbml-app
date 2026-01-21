<template>
	<view class="service">
		<view class="s_m">
			<view class="s_m_t">
				<view class="s_m_t_t">
					{{noticeData.name}}
				</view>
				<view class="s_m_t_b"><text class="iconfont">&#xe64e;</text>{{noticeData.updateTime}}</view>
			</view>
			<view v-html="noticeData.content" class="s_m_m"></view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				id:0,
				noticeData:{
					name:'',
					updateTime:'',
					content:''
				}
			}
		},
		onLoad(options) {
			this.id = options.id
			if(options.id){
				this.getData(options.id)
			}
		},
		methods: {
			async getData(id){
				const res = await this.$get('/notice/getDetail',{
					id:id
				})
				if(res.data){
					this.noticeData = res.data
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	
	.s_m_t{
		border-bottom: 1px solid rgba(150, 150, 150, 0.33);
		padding-bottom: 40rpx;
		margin-bottom: 40rpx;
		.s_m_t_t{
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			line-height: 60rpx;
		}
		.s_m_t_b{
			font-size: 26rpx;
			font-family: Arial;
			font-weight: 400;
			color: #000000;
			// display: flex;
			// align-items: center;
			margin-top: 27rpx;
			text{
				font-size: 35rpx;
				margin-right: 8rpx;
			}
		}
	}
	.service {
		padding-bottom: 48rpx;
		.s_b {
			width: 690rpx;
			justify-content: space-between;
			margin: 0 auto;
			margin-top: 50rpx;
			.s_b_l {
				width: 340rpx;
				height: 90rpx;
				border: 1px solid #969696;
				border-radius: 45rpx;
				text-align: center;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #969696;
				line-height: 90rpx;
			}
			.s_b_r{
				width: 340rpx;
				height: 90rpx;
				background: #FF6E2E;
				border-radius: 45rpx;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
				text-align: center;
				line-height: 90rpx;
			}
		}

		.s_t {
			padding-top: 60rpx;
			text-align: center;
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;

			image {
				width: 190rpx;
				height: 190rpx;
				margin: 0 auto;
			}
		}

		.s_m {
			margin: 0 30rpx;
			// margin-top: 73rpx;
			background: #F6F6F6;
			border-radius: 20rpx;
			padding: 0 40rpx;
			padding-top: 50rpx;
			padding-bottom: 32rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			line-height: 48rpx;
		}
	}
	/deep/ img{
		width: 100%;
	}
</style>