<template>
	<view class="app">
		<view :style="'background-image: url('+ backImg +');'" class="c-1">
			<view class="c-3">
				<view class="c-4">
					<image style="width: 260rpx;height: 260rpx;" :src="androidImg"></image>
				</view>
			</view>
			<view class="c-2">
				<button class="c2down" @click="download" type="default">下载神比孖良</button>
			</view>
			<view class="c-7">
				直接扫码或截屏用手机识别二维码安装
			</view>
		</view>
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				link: this.$appLink,
				cdn: this.$cdn,
				androidImg: this.$cdn + '/app/android/shbml.png',
				backImg:this.$cdn + '/static/download.png',
			}
		},
		methods: {
			openCustomer() {
				this.$refs.popup.open()
			},
			isAndroid() {
				return navigator.userAgent.indexOf('Android') > -1 || navigator.userAgent.indexOf('Linux') > -1 ||
					navigator.userAgent.indexOf('Windows') > -1;
			},
			isIOS() {
				return !!navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/) || navigator.userAgent.toLowerCase()
					.indexOf("iPhone") !== -1;
			},
			download() {
				if (uni.getSystemInfoSync().platform === 'ios') {
					window.location.href = 'https://apps.apple.com/app/%E7%A5%9E%E6%AF%94%E5%AD%96%E8%89%AF/id6449698181'
				}else{
					window.location.href = 'https://sj.qq.com/appdetail/com.shbml.rs'
				}
			}
		}
	}
</script>

<style scoped lang="scss">
	.c2down{
		width: 630rpx;
		height: 116rpx;
		background: linear-gradient(233deg, #FFAE26, #FF652F);
		border-radius: 58rpx;
		font-size: 36rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		line-height: 116rpx;
		text-align: center;
		margin: 0 auto;
		margin-top: 40rpx;
		margin-bottom: 33rpx;
	}
	.popup_b_b {
		font-size: 30rpx;
		padding: 0 40rpx;
		border-radius: 20rpx;
		background-color: #ff6d2e;
		color: #ffffff;
	}

	.popup_c {
		width: 70%;
		margin: 0 auto;
		// height: 400rpx;
		background: #FFFFFF;
		padding: 30rpx;
		border-radius: 10rpx;
		text-align: center;

		.popup_c_t {
			margin-bottom: 40rpx;
		}
	}

	.app {
		background-color: #FFFFFF;
	}

	.tips {
		position: fixed;
		width: 100%;
		height: 100%;
		top: 0;
		left: 0;
		background-color: rgba(0, 0, 0, 0.6);
		z-index: 999;
		display: flex;
		justify-content: center;

		image {
			width: 70%;
			margin-top: 20rpx;
		}
	}

	.c-1 {
		width: 100vw;
		max-width: 800rpx;
		height: 100vh;
		background-repeat: no-repeat;
		background-size: 100% 960rpx;
		padding-top: 733rpx;
		margin: 0 auto;
	}

	.c-2 {
		// background-color: #FFFFFF;
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		// width: 100vw;
		height: auto;
	}

	.c-3 {
		background-color: #FFFFFF;
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		width: 361rpx;
		height: 361rpx;
		background: #FFFFFF;
		border-radius: 20rpx;
		margin: 0 auto;
		box-shadow: 1rpx 1rpx 10rpx rgba(0, 0, 0, .1);
	}

	.c-4 {
		background: url("@/static/images/share/bk.png") no-repeat;
		background-size: 100% 100%;
		padding: 20rpx;
		max-width: 314rpx;
		width: auto;
		max-height: 314rpx;
		height: auto;
	}
	.c-7{
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #969696;
		line-height: 48rpx;
		text-align: center;
		padding-bottom: 142rpx;
	}
	.c-5 {
		display: flex;
		flex-direction: row;
		justify-content: flex-start;
		align-items: center;
		background-color: #FFFFFF;
		position: fixed;
		top: 0rpx;
		width: 100%;
		height: 88rpx;
		margin: 30rpx;
	}

	.t-1 {
		color: #333333;
		font-size: 30rpx;
		text-align: center;
		width: calc(100%);
		height: auto;
		margin-bottom: 50rpx;
	}

	.img-1 {
		width: 200rpx;
		height: 200rpx;
		margin: 0rpx 0rpx 50rpx 0rpx;
		border-style: solid;
		border-color: unset;
		border-width: 0rpx;
		border-radius: 100rpx;
	}

	.img-2 {
		width: 24rpx;
		height: 38rpx;
	}

	.btn-1 {
		font-size: 32rpx;
		font-weight: bold;
		color: #FFFFFF;
		background: linear-gradient(to bottom right, #ffb2bf, $base-color);
		border-style: solid;
		border-radius: 60rpx;
		padding: 30rpx 60rpx 30rpx 60rpx;
		height: 120rpx;
	}
</style>