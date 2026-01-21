<template>
	<view>
		<!-- 微信小程序头部导航栏 -->
		<!-- #ifdef MP-WEIXIN -->
		<view :style="{height:navHeight+'rpx'}" class="wx-head-block"></view>
		<view class="wx-head-mod"
			:style="{height:navHeight+'rpx',backgroundColor:navBackgroundColor,textAlign:'center'}">
			<view class="wx-head-mod-nav" :style="{height:navigationBarHeight+'rpx',top:statusBarHeight+'rpx'}">
				<view class="wx-head-mod-nav-content"
					:style="{height:customHeight+'rpx',justifyContent:textAlign === 'center'?'center':'left'}">
					<!-- 文本区 -->
					<view class="wx-head-mod-nav-content-mian"
						:style="{width:navTextWidth,lineHeight:customHeight + 'rpx',paddingLeft:textPaddingLeft*scaleFactor+'rpx',fontSize:fontSize*scaleFactor+'rpx',fontWeight:fontWeight,color:titleColor}">
						{{textContent}}
					</view>
					<!-- 返回按钮 -->
					<view class="wx-head-mod-nav-content-back" :style="{display:isBackShow?'flex':'none'}"
						@click="backEvent">
						<view class="wx-head-mod-nav-content-back-img"
							:style="{width:backImageWidth*scaleFactor+'rpx',height:backImageHeight*scaleFactor+'rpx'}">
							<!-- <image :src="backImageUrl" mode="" style="width: 100%;height: 100%;"></image> -->
							<text class="iconfont">&#xe629;</text>
						</view>
					</view>
				</view>
			</view>
		</view>
		<!-- #endif -->

		<!-- 除微信小程序之外的其他设备 -->
		<!-- #ifndef MP-WEIXIN -->
		<view :style="{height:navHeightValue*scaleFactor+statusBarHeight+'rpx'}" class="wx-head-block"></view>
		<view class="other-head-mod"
			:style="{height:navHeightValue*scaleFactor+statusBarHeight+'rpx',backgroundColor:navBackgroundColor,textAlign:'center'}">
			<view class="other-head-mod-mian"
				:style="{height:navHeightValue*scaleFactor+'rpx',justifyContent:textAlign === 'center'?'center':'left'}">
				<!-- 返回按钮 -->
				<view class="other-head-mod-mian-back" v-show="isBackShow" @click="backEvent">
					<view class="other-head-mod-mian-back-img"
						:style="{width:backImageWidth*scaleFactor+'rpx',height:backImageHeight*scaleFactor+'rpx'}">
						<!-- <image :src="backImageUrl" mode="" style="width: 100%;height: 100%;"></image> -->
						<text class="iconfont">&#xe629;</text>
					</view>
				</view>
				<!-- 标题 -->
				<view class="other-head-mod-mian-title" :style="{width:windowWidth - 184+'rpx',lineHeight:navHeightValue*scaleFactor+'rpx',
					paddingLeft:textPaddingLeft*scaleFactor+'rpx',fontSize:fontSize*scaleFactor+'rpx',
					fontWeight:fontWeight,color:titleColor}">
					{{textContent}}
				</view>
				<view v-show="deafultType === 1" class="other-head-mod-mian-home">
					<view class="close_wrapper">
						<text class="iconfont" @click.stop="navTo('/pages/tabbarSbml/home?type=switch')">&#xe61b;</text>
						<text class="line"></text>
						<text class="iconfont" @click.stop="navTo('/pages/tabbarSbml/ai?type=switch')">&#xea6c;</text>
					</view>
				</view>
				<view v-show="deafultType === 2" @click="rightClick()" class="other-head-mod-mian-text">
					申请记录
				</view>
			</view>
		</view>
		<!-- #endif -->
	</view>
</template>

<script>
	const app = getApp()
	import {
		systemInfo
	} from '@/static/js/system-info.js'
	export default {
		name: "headView",
		props: {
			// 右侧类型
			deafultType: {
				type: Number,
				default: 1
			},
			// 文本区域位置 left：左  center：中
			textAlign: {
				type: String,
				default: 'center'
			},
			// 文本区内容
			textContent: {
				type: String,
				default: '商城'
			},
			// 文本区离左边的距离
			textPaddingLeft: {
				type: Number,
				default: 0
			},
			// 是否需要返回按钮
			isBackShow: {
				type: Boolean,
				default: true
			},
			// 返回路径
			backUrl:{
				type: Boolean,
				default: false
			},
			// 文本区字体大小
			fontSize: {
				type: Number,
				default: 18 //px
			},
			// 文本区字体粗细
			fontWeight: {
				type: Number,
				default: 800
			},
			// 文本区返回按钮图片宽
			backImageWidth: {
				type: Number,
				default: 12 //px
			},
			// 文本区返回按钮图片高
			backImageHeight: {
				type: Number,
				default: 24 //px
			},
			// 返回按钮图标路径
			// backImageUrl: {
			// 	type: String,
			// 	default: '/static/backImage.svg'
			// },
			// 导航栏整体背景颜色
			navBackgroundColor: {
				type: String,
				default: '#ffffff'
			},
			// 标题字体颜色
			titleColor: {
				type: String,
				default: '#000000',
			},

			/******** h5端，app端需要传入自定义导航栏高度 *******/
			navHeightValue: {
				type: Number,
				default: 44 //px
			}
		},
		computed: {
			// 文本区宽度
			navTextWidth() {
				if (this.textAlign === 'center') {
					return (this.windowWidth - (this.windowWidth - this.menubarLeft) * 2) + 'rpx'
				} else {
					return this.menubarLeft + 'rpx'
				}
			},
			// 文本区paddingLeft
			textPaddingleft() {
				if (this.textAlign === 'center') {
					return '0'
				} else {
					return this.textPaddingLeft + 'rpx'
				}
			}
		},
		data() {
			return {
				statusBarHeight: app.globalData.statusBarHeight, //状态栏高度
				navHeight: app.globalData.navHeight, //头部导航栏总体高度
				navigationBarHeight: app.globalData.navigationBarHeight, //导航栏高度
				customHeight: app.globalData.customHeight, //胶囊高度
				scaleFactor: app.globalData.scaleFactor, //比例系数
				menubarLeft: app.globalData.menubarLeft, //胶囊定位的左边left
				windowWidth: app.globalData.windowWidth * app.globalData.scaleFactor
			};
		},
		methods: {
			rightClick() {
				this.navTo('/pages/partner/addPartner/applicationList')
			},
			backEvent() {
				// uni.navigateBack({
				// 	delta: 1
				// })
				if(this.backUrl){
					this.back()
				}else{
					uni.switchTab({
						url: '/pages/tabbarSbml/home'
					})
				}
			},
			backHome() {
				uni.switchTab({
					url: '/pages/tabbarSbml/home'
				})
			}
		},
		created() {
			/* 获取设备信息 */
			const SystemInfomations = systemInfo()
			/* 通用平台 */
			this.statusBarHeight = SystemInfomations.statusBarHeight //状态栏高度
			this.scaleFactor = SystemInfomations.scaleFactor //比例系数
			this.windowWidth = SystemInfomations.windowWidth //当前设备的屏幕宽度
			/* 微信小程序平台 */
			// #ifdef MP-WEIXIN
			this.navHeight = SystemInfomations.navHeight + SystemInfomations.statusBarHeight //头部导航栏总高度
			this.navigationBarHeight = SystemInfomations.navHeight //头部导航栏高度
			this.customHeight = SystemInfomations.menuButtonHeight //胶囊高度
			this.menubarLeft = SystemInfomations.menuButtonLeft //胶囊左边界距离左上角的距离
			// #endif

		}
	}
</script>

<style scoped lang="scss">
	.other-head-mod-mian-text {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #000000;
		position: absolute;
		right: 30rpx;
	}

	.close_wrapper {
		border: 2rpx solid #e5e5e5;
		border-radius: 100rpx;
		height: 56rpx;
		display: flex;
		flex-direction: row;
		align-items: center;

		.iconfont {
			font-weight: bold;
			font-size: 34rpx;
			padding: 10rpx 20rpx;
			color: #000;

			&:nth-child(1) {
				font-size: 40rpx;
			}
		}

		.line {
			border-left: 2rpx solid #e5e5e5;
			height: 30rpx;
		}
	}

	/* #ifdef MP-WEIXIN */
	.wx-head-mod {
		box-sizing: border-box;
		width: 100%;
		position: fixed;
		top: 0;
		left: 0;
	}

	.wx-head-mod-nav {
		box-sizing: border-box;
		width: 100%;
		position: absolute;
		left: 0;
		display: flex;
		justify-content: center;
		align-items: center;

	}

	.wx-head-mod-nav-content {
		box-sizing: border-box;
		width: 100%;
		display: flex;
		justify-content: left;
		align-items: center;
		position: relative;
	}

	/* 文本区 */
	.wx-head-mod-nav-content-mian {
		box-sizing: border-box;
		height: 100%;
		white-space: nowrap;
		text-overflow: ellipsis;
		overflow: hidden;
	}

	/* 返回按钮 */
	.wx-head-mod-nav-content-back {
		box-sizing: border-box;
		width: 60rpx;
		height: 100%;
		/* background-color: aqua; */
		position: absolute;
		top: 0;
		left: 32rpx;
		display: flex;
		align-items: center;
		justify-content: left;
	}

	.wx-head-mod-nav-content-back-img {
		box-sizing: border-box;
	}

	/* #endif */

	/* #ifndef MP-WEIXIN */
	.other-head-mod {
		box-sizing: border-box;
		width: 100%;
		position: fixed;
		top: 0;
		left: 0;
		z-index: 999;
	}

	.other-head-mod-mian {
		box-sizing: border-box;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: left;
		position: absolute;
		left: 0;
		bottom: 0;
	}

	/* 返回按钮 */
	.other-head-mod-mian-back {
		box-sizing: border-box;
		height: 100%;
		/* width: 60rpx; */
		position: absolute;
		left: 32rpx;
		top: 0;
		display: flex;
		align-items: center;
	}

	.other-head-mod-mian-home {
		box-sizing: border-box;
		height: 100%;
		/* width: 60rpx; */
		position: absolute;
		right: 32rpx;
		top: 0;
		display: flex;
		align-items: center;
	}

	/* 标题 */
	.other-head-mod-mian-title {
		box-sizing: border-box;
		height: 100%;
		white-space: nowrap;
		text-overflow: ellipsis;
		overflow: hidden;
	}

	/* #endif */
</style>