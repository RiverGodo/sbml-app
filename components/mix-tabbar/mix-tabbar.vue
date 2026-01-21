<template>
	<view class="ynq-tabbar b-t">
		<view class="ynq-tabbar-bg-box">
			<!-- <image class="ynq-tabbar-bg" :src="tabbarTop" mode="aspectFill"></image> -->
			<!-- <view class="ynq-mid-icon" @tap="midClick">
				<image :src="centerButton" mode="aspectFill"></image>
			</view> -->
			<view class="ynq-tabbar-box">
				<view class="ynq-tabbar-item" v-for="(tab,index) in data" :key="index" @tap="tabbarItemClick(tab,index)">
					<u-badge v-if="messageNumber" :offset="[3,20]" :absolute="true" :isDot="true" type="error">
					</u-badge>
					<image class="ynq-tabbar-icon" :src="tabbarIndex==index?tab.selectedIconPath:tab.iconPath"
								 mode="aspectFill">
					</image>
					<view class="ynq-tabbar-text" :class="tabbarIndex==index?'ynq-tabbar-text-select':''">{{tab.text}}
					</view>
				</view>
			</view>
		</view>
		<!-- IOS安全距离START -->
		<view class="ynq-ios-aq"></view>
		<!-- IOS安全距离END -->
	</view>
</template>

<script>
	var _this, js;
	export default {
		props: ["index"],
		data() {
			return {
				upDataMsg: null,
				title: '',
				list: [{
						name: '转发任务'
					},
					{
						name: '转发藏品'
					},
					{
						name: '转发广告'
					},
					{
						name: '转发动态'
					}
				],
				// 计时器时间
				countTime: 0,
				// 计时器对象
				countTimer: null,
				tabbarIndex: 0,
				showScans: false,
				messageNumber: 0,
				centerButton: this.$cdn + '/static/store/bar-add.png',
				data: [{
						"pagePath": "/pages/tabbar/home",
						"text": "首页",
						"iconPath": '/static/images/tabbar/tab-home.png',
						"selectedIconPath": '/static/images/tabbar/tab-home-current.png'
					},
					{
						"pagePath": "/pages/tabbar/category",
						"text": "分类",
						"iconPath": '/static/images/tabbar/tab-cate.png',
						"selectedIconPath": '/static/images/tabbar/tab-cate-current.png'
					},
					{
						"pagePath": "/pages/tabbar/cart",
						"text": "购物车",
						"iconPath": '/static/images/tabbar/tab-cart.png',
						"selectedIconPath": '/static/images/tabbar/tab-cart-current.png'
					},
					{
						"pagePath": "/pages/tabbar/user",
						"text": "我的",
						"iconPath": '/static/images/tabbar/tab-user.png',
						"selectedIconPath": '/static/images/tabbar/tab-user-current.png'
					}
				]
			};
		},
		mounted() {
			this.tabbarIndex = this.index
			uni.hideTabBar();
		},
		methods: {
			tabbarItemClick(tab, index) {
				uni.redirectTo({
					url:tab.pagePath
				})
			},
			midClick() {
				this.navTo('/pages_store/ad/adAdd',{login:true})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.ynq-tabbar {
		// border-top: 1rpx solid #eee;
		width: 100%;
		position: fixed;
		bottom: 0;
		left: 0;
		z-index: 98;
		background-color: #FFFFFF;
		.ynq-ios-aq {
			height: env(safe-area-inset-bottom);
		}
		.ynq-tabbar-bg-box {
			width: 100%;
			height: 96rpx;
			//height: 118rpx;
			position: relative;

			.ynq-tabbar-bg {
				width: 100%;
				height: 100%;
			}

			.ynq-mid-icon {
				position: absolute;
				top: 8rpx;
				left: 0;
				right: 0;
				margin: auto;
				border-radius: 100%;
				width: 80rpx;
				height: 80rpx;
				// background-color: $theme-color;
				// padding: 20rpx;
				z-index: 10;
				// transform: scale(0.65) translate(-78%, -15%);

				image {
					width: 100%;
					height: 100%;
					// transform: scale(0.9);
				}
			}


			.ynq-tabbar-box {
				width: 100%;
				height: 96rpx;
				position: absolute;
				bottom: 0;
				left: 0;
				display: flex;
				background-color: #FFFFFF;

				.ynq-tabbar-item {
					flex: 1;
					height: 100%;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;

					.ynq-tabbar-icon {
						width: 48rpx;
						height: 48rpx;
						padding: 2px;
						/*  */
					}

					.ynq-tabbar-text {
						color: #999;
						margin-top: 6rpx;
						line-height: 1;
						font-size: 22rpx;
						font-family: Source Han Sans CN;
						font-weight: 400;
						color: #969696;
					}

					.ynq-tabbar-text-select {
						color: $base-color;
					}
				}
			}
		}
	}
</style>