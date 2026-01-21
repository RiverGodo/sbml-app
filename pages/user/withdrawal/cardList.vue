<template>
	<view class="cl">
		<view @click="back()" v-for="(item,index) in cardList" :key="index" class="cl_s">
			<view @click.stop="delCard(item.id)" class="cl_s_f">解绑</view>
			<view class="cl_s_t">
				<view class="cl_s_t_1">
					{{item.name}}
				</view>
				<view class="cl_s_t_2">
					{{item.branch}}
				</view>
			</view>
			<view class="cl_s_n">
				{{item.number}}
			</view>
		</view>
		<button v-if="cardList.length === 0" @click="navTo('/pages/user/withdrawal/bindCard')" class="cl_b"
			type="default">添加银行卡</button>
	</view>
</template>

<script>
	import common from '../../../static/js/common';
	export default {
		data() {
			return {
				colorList: ['#4C60F3', '#57BEA1', '#EB574C', '#FF712D'],
				cardList: []
			}
		},
		onShow() {
			this.init();
		},
		methods: {
			async init() {
				const res = await this.$get('/user-bank/get')
				console.log(res);
				if (res.data && !this.cardList.length) {
					this.cardList.push(res.data)
				}
			},
			delCard(id) {
				console.log(id);
				var that = this
				uni.showModal({
					confirmText: "解绑",
					content: "是否解绑银行卡",
					title: "温馨提示",
					success: async function(res) {
						if (res.confirm) {
							const res2 = await that.$post('/user-bank/del')
							common.showToast('解绑成功')
							setTimeout(() => {
								that.back();
							}, 1000)
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.cl {
		background: #F6F6F6;
		height: 100vh;
		padding-top: 40rpx;

		.cl_b {
			width: 690rpx;
			height: 80rpx;
			background: #FF712D;
			border-radius: 40rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			line-height: 80rpx;
			text-align: center;
			margin: 0 auto;
			margin-top: 100rpx;
		}

		.cl_s_t {
			margin-left: 128rpx;
			padding-top: 42rpx;

			.cl_s_t_1 {
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
			}

			.cl_s_t_2 {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
			}
		}

		.cl_s_n {
			margin-left: 128rpx;
			margin-top: 44rpx;
			font-size: 36rpx;
			font-family: Arial;
			font-weight: bold;
			color: #FFFFFF;
		}

		.cl_s {
			background: #ffffff;
			margin: 0 auto;
			width: 690rpx;
			height: 260rpx;
			background: #EB574C;
			border-radius: 20rpx;
			position: relative;

			.cl_s_f {
				position: absolute;
				right: 0;
				width: 119rpx;
				height: 50rpx;
				background: rgba(0, 0, 0, 0.2);
				// opacity: 0.2;
				border-radius: 0 20rpx 0 20rpx;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				text-align: center;
				line-height: 50rpx;
			}
		}
	}
</style>