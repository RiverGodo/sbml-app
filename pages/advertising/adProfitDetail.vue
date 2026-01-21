<template>
	<view class="_main_box">
		<text class="_ad_name_text">广告名称</text>
		<view class="_common_box  _common_crosswise">
			<view class="_basic_information_image">
				<text class="iconfont">&#xe632;</text>
			</view>
			<!-- <image class="_basic_information_image" :src="cdn + '/static/ad/ad_list_icon.png'"></image> -->
			<view class="_basic_information_text_box _common_lengthways">
				<text class="_common_black_text_bold">{{adData.ad.name}}</text>
				<text class="_common_gray_text_top">广告时段：{{adTime}}</text>
				<text class="_common_gray_text_top">广告地区：{{area}}</text>
			</view>
		</view>

		<!--广告主-->
		<view class="_common_box  _common_lengthways">
			<view class="_common_label">广告主</view>
			<text class="_common_black_text _common_margin_top">广告主：{{adData.adUserName}}</text>
			<text class="_common_black_text _common_margin_top">消耗广告卡：{{adData.costAdCard}}</text>
		</view>

		<!--浏览者-->
		<view class="_common_box  _common_lengthways">
			<view class="_common_label">浏览者</view>
			<view class="_common_crosswise _common_margin_top">
				<text class="_common_black_text">广告收益：{{adData.userAwardPointsTotal}}积分</text>
				<view class="_common_more" style="margin-right: 10rpx;"
					v-if="adData.userAwardPointsTotal > 0 && isVisitorMore">
					<text v-if="!isUserAwardMore" @click="visitorMore()" class="iconfont _common_more"
						style="color: #969696; ">&#xe798;</text>
					<text v-else @click="visitorMore()" class="iconfont _common_more"
						style="color: #969696;">&#xe797;</text>
				</view>

			</view>

			<view v-if="adData.userAwardPointsTotal > 0" class="_line"></view>
			<view class="_list_box" :style="{height: userAwardHeight}">
				<view v-for="(item, key) in adData.userAwardDetail" :key="key" class="_item_box">
					<view class="_item_label"></view>
					<text class="_common_black_text_left">用户UID:{{key}}</text>
					<view class="_item_integral_box">
						<text class="_common_gray_text">积分：</text>
						<text class="_common_orange_text">{{item}}</text>
					</view>
				</view>
			</view>
		</view>

		<!--区代理-->
		<view class="_common_box  _common_lengthways">
			<view class="_common_label">区代理</view>
			<view class="_common_crosswise _common_margin_top">
				<view class="_common_crosswise">
					<text class="_common_black_text">广告收益：</text>
					<text class="_common_orange_text">{{adData.proxyAwardPointsTotal}}积分</text>
				</view>
				<view class="_common_more" style="margin-right: 10rpx;"
					v-if="adData.proxyAwardPointsTotal > 0 && isProxyVisitorMore">
					<text v-if="!isProxyAwardMore" @click="agencyMore()" class="iconfont _common_more"
						style="color: #969696; ">&#xe798;</text>
					<text v-else @click="agencyMore()" class="iconfont _common_more"
						style="color: #969696;">&#xe797;</text>
				</view>

			</view>

			<view v-if="adData.proxyAwardPointsTotal > 0" class="_line"></view>

			<view class="_list_box" :style="{height: proxyAwardHeight}">
				<view v-for="(item, key) in adData.proxyAwardDetail" :key="key" class="_item_box">
					<view class="_item_label"></view>
					<text class="_common_black_text_left">代理PID:{{key}}</text>
					<view class="_item_integral_box">
						<text class="_common_gray_text">积分：</text>
						<text class="_common_orange_text">{{item}}</text>
					</view>
				</view>
			</view>
		</view>

		<!--平台-->
		<view class="_common_box  _common_lengthways">
			<view class="_common_label">平&ensp;台</view>
			<view class="_common_crosswise _common_margin_top">
				<text class="_common_black_text">获得积分：</text>
				<text class="_common_orange_text">{{adData.platformAwardPoints}}积分</text>
			</view>
		</view>

		<!--区块浏览器-->
		<view class="_common_box  _common_lengthways">
			<view class="_common_label" style="width: 153rpx;">区块浏览器</view>
			<view v-if="adData.link" class="_block_box">
				<image class="_block_image" :src="cdn + '/static/ad/ad_link_icon.png'"></image>
				<text class="_block_text">{{adData.link}}</text>
				<uni-link class="_block_button" showUnderLine='false' :href="adData.link"
					style="color: #FF6F2E; ">查看</uni-link>
			</view>

			<view class="_block_box">
				<image class="_block_image" :src="cdn + '/static/ad/ad_secret_key_icon.png'"></image>
				<text class="_block_text">{{secretKey}}</text>
				<image @click="secretKeyShowOrHide(adData.secretKey)" class="_block_image" style="margin-left: 10rpx;"
					:src="isShowImage"></image>
				<view @click="setCopy(adData.secretKey)" class="_block_button"
					style="color: #969696; background-color: #EDEDED;">复制</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				cdn: this.$cdn,
				adId: '', //广告ID
				type: 0, //广告列表类型 1用户 2代理
				adData: {
					ad: {
						name: ''
					}
				}, //广告详情
				adTime: '', //广告时间段 
				area: '', //广告投放地域
				isShow: false, //是否隐藏
				secretKey: '', //区块key
				isShowImage: '../../static/images/ad/ad_secret_key_show_icon.png',

				userAwardHeight: "", //浏览者展示高度
				isUserAwardMore: true, //是否展示更多
				isVisitorMore: true, //是否有更多的数据可以查看

				proxyAwardHeight: "", //代理展示高度
				isProxyAwardMore: true, //代理是否展示更多
				isProxyVisitorMore: true, //是否有更多的代理数据可查看
			}
		},

		onLoad(option) {
			this.type = option.type;
			this.adId = option.adId;
			this.adTime = option.adTime;
			this.area = option.area;
			this.getAdProfitDetail(this.adId);
		},
		methods: {
			//获取广告详情数据
			async getAdProfitDetail(adId) {

				var url = '';
				if (this.type == 1) { //用户
					url = '/ad/userAwardDetail'
				} else if (this.type == 2) { //代理
					url = '/ad/proxyAwardDetail'
				}

				let res = await this.$get(url, {
					id: adId
				})

				if (res != null && res.data != null) {
					this.adData = res.data;
					this.visitorMore();
					this.agencyMore();
					this.secretKeyShowOrHide(this.adData.secretKey);
				}
			},

			//显示和隐藏
			secretKeyShowOrHide(secretKey) {
				if (this.isShow) {
					this.secretKey = this.adData.secretKey;
					this.isShowImage = '../../static/images/ad/ad_secret_key_show_icon.png';
				} else {
					let front = secretKey.substring(0, 4);
					let later = secretKey.substring(secretKey.length - 4, secretKey.length);
					this.secretKey = front + '****' + later;
					this.isShowImage = '../../static/images/ad/ad_secret_key_hide_icon.png';
				}
				this.isShow = !this.isShow;
			},

			//复制
			setCopy(copyData) {
				uni.setClipboardData({
					data: copyData, // 必须字符串
					success: function() {
						console.log('success');
					}
				});
			},

			//浏览者查看更多
			visitorMore() {
				var count = Object.keys(this.adData.userAwardDetail).length;
				this.updateState(count, this.isVisitorMore, this.userAwardHeight, this.isUserAwardMore, 1);
			},

			//区代理查看更多
			agencyMore() {
				var count = Object.keys(this.adData.proxyAwardDetail).length;
				this.updateState(count, this.isProxyVisitorMore, this.proxyAwardHeight, this.isProxyAwardMore, 2);
			},

			/** 改变上下拉展示更多
			 * 
			 * @param {Object} count        最多可展示的数量
			 * @param {Object} visitorMore  是否可展示 当前是超过4个才展示
			 * @param {Object} Height       展示的高度
			 * @param {Object} isState      true展示 false收起
			 * @param {Object} type      	1浏览者 2区代理
			 */
			updateState(count, visitorMore, Height, isState, type) {
				if (count > 4) {
					visitorMore = true;
				} else {
					visitorMore = false;
				}
				if (visitorMore) {
					if (!isState) {
						Height = 'auto';
					} else {
						if (count > 4) {
							count = 4;
						}
						Height = (count * 60) + 'rpx';
					}
					isState = !isState;
				}
				if (type == 1) {
					this.isVisitorMore = visitorMore;
					this.userAwardHeight = Height;
					this.isUserAwardMore = isState;
				} else {
					this.isProxyVisitorMore = visitorMore;
					this.proxyAwardHeight = Height;
					this.isProxyAwardMore = isState;
				}

			}

		}
	}
</script>
<style>
	page {
		background-color: #F6F6F6;
	}
</style>
<style lang="scss" scoped>


	._main_box {
		display: flex;
		flex-direction: column;
		padding: 20rpx;

		._ad_name_text {
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #333333;
		}

		//基本信息
		._basic_information_image {
			width: 70rpx;
			height: 70rpx;
			border-radius: 35rpx;
			background-color: #FF6F2E;
			display: flex;
			align-items: center;
			justify-content: center;
		
			.iconfont{
				color: #FFFFFF;
				font-size: 35rpx;
			}
		}
	
	

		._basic_information_text_box {
			margin-left: 25rpx;
		}

		._line {
			width: 100%;
			height: 1rpx;
			background: #FFA727;
			border: 1px solid #EDEDED;
			margin-top: 40rpx;
		}


		//观看者等 列表
		._list_box {
			overflow: hidden;
			display: flex;
			flex-direction: column;


			._item_box {
				margin-top: 35rpx;
				display: flex;
				flex-direction: row;
				align-items: center;

				._item_label {
					width: 6rpx;
					height: 6rpx;
					background: #FF6F2E;
					border-radius: 3rpx;
				}

				._item_integral_box {
					display: flex;
					flex-direction: row;
					margin-left: auto;
				}
			}




		}

		//区块浏览器
		._block_box {
			display: flex;
			flex-direction: row;
			align-items: center;
			margin-top: 34rpx;

			._block_image {
				width: 30rpx;
				height: 30rpx;
				flex-shrink: 0;
			}

			._block_text {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
				margin-left: 12rpx;

				display: -webkit-box;
				overflow: hidden;
				text-overflow: ellipsis;
				word-wrap: break-word;
				white-space: normal !important;
				-webkit-line-clamp: 1;
				-webkit-box-orient: vertical;
			}

			._block_button {
				width: 105rpx;
				height: 40rpx;
				background: #FFF3E1;
				border-radius: 20rpx;
				display: flex;
				font-size: 26rpx;
				flex-shrink: 0;
				color: #FF6F2E;
				align-items: center;
				justify-content: center;
				margin-left: auto;
			}
		}
	}



	._common_label {
		width: 97rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 40rpx;
		background: #4F585F;
		border-radius: 8rpx 8rpx 0rpx 8rpx;
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		text-align: center;
		font-weight: 400;
		color: #FFFFFF;
	}

	._common_box {
		background: #FFFFFF;
		border-radius: 20rpx;
		padding: 25rpx 20rpx;
		margin-top: 30rpx;
	}

	._common_crosswise {
		display: flex;
		flex-direction: row;
	}

	._common_lengthways {
		display: flex;
		flex-direction: column;
	}

	._common_black_text {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		color: #000000;
		font-weight: 400;

		&_bold {
			font-size: 32rpx;
			font-weight: 700;
			color: #000000;
		}

		&_left {
			margin-left: 20rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			color: #000000;
		}

	}

	._common_gray_text {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #969696;

		&_top {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			margin-top: 20rpx;
		}
	}

	._common_orange_text {
		font-size: 26rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #FF6F2E;
	}

	._common_margin_top {
		margin-top: 35rpx;
	}


	._common_more {
		width: 20rpx;
		height: 20rpx;
		margin-left: auto;
	}
</style>