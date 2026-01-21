<template>
	<view class="ranking">
		<view :style="'background-image: url('+ backImg +');'" class="r_m">
			<view class="r_m_t w_flex_center">
				<text @click="back()" class="iconfont left">&#xe629;</text>
				<text @click="handleShare()" class="iconfont right">&#xe7c5;</text>
			</view>
			<view class="r_m_m">
				<view class="r_m_m_t w_flex_center">
					<view @click="handleSelect(0)"
						:class="selectIndex === 0 ? 'r_m_m_t_l single active' : 'r_m_m_t_l single'">
						数量排行
					</view>
					<view @click="handleSelect(1)"
						:class="selectIndex === 1 ? 'r_m_m_t_l single active' : 'r_m_m_t_l single'">
						时长排行
					</view>
				</view>
				<view class="r_m_m_t2 w_flex_center">
					<view @click="timeVisible = true" class="r_m_m_t2_l single">
						<text class="iconfont">&#xe64e;</text>{{timeRegion}}
					</view>
					<view class="line"></view>
					<view @click="arearVisible = true" class="r_m_m_t2_r single">
						<text class="iconfont">&#xe672;</text>{{arearRegion}}
					</view>
				</view>
				<view class="r_m_m_m">
				<!-- 	<mescroll-uni height="54%" :bottombar="false" ref="mescrollRef" @init="mescrollInit"
						@down="downCallback" @up="loadDataList" :up="upOption"> -->
						<view v-for="(item,index) in dataList" :key="index" class="r_m_m_m_s w_flex_center">
							<view class="r_m_m_m_s_l w_flex_center">
								<view v-if="index === 0"
									:style="'background-image: url('+ $cdn + '/static/rank1.png' +');color:#D15C06'"
									class="r_m_m_m_s_l_l">
									{{index + 1}}
								</view>
								<view v-if="index === 1"
									:style="'background-image: url('+ $cdn + '/static/rank2.png' +');color:#6F92A2'"
									class="r_m_m_m_s_l_l">
									{{index + 1}}
								</view>
								<view v-if="index === 2"
									:style="'background-image: url('+ $cdn + '/static/rank3.png' +');color:#8E6958'"
									class="r_m_m_m_s_l_l">
									{{index + 1}}
								</view>
								<view v-if="index !== 0 && index !== 1 && index !== 2" class="r_m_m_m_s_l_l">
									{{index + 1}}
								</view>
								<image class="app_t_i" :src="item.headImg"></image>
								<text>{{item.nickName}}</text>
							</view>
							<view v-show="selectIndex === 0">
								<view v-show="timeType == 0" class="r_m_m_m_s_r">{{item.dayNum}}</view>
								<view v-show="timeType == 1" class="r_m_m_m_s_r">{{item.weekNum}}</view>
								<view v-show="timeType == 2" class="r_m_m_m_s_r">{{item.monthNum}}</view>
								<view v-show="timeType == 3" class="r_m_m_m_s_r">{{item.yearNum}}</view>
							</view>
							<view v-show="selectIndex === 1">
								<view v-show="timeType == 0" class="r_m_m_m_s_r">{{item.daySeconds}}</view>
								<view v-show="timeType == 1" class="r_m_m_m_s_r">{{item.weekSeconds}}</view>
								<view v-show="timeType == 2" class="r_m_m_m_s_r">{{item.monthSeconds}}</view>
								<view v-show="timeType == 3" class="r_m_m_m_s_r">{{item.yearSeconds}}</view>
							</view>
						</view>
					<!-- </mescroll-uni> -->
				</view>
			</view>
		</view>
		<view class="r_b w_flex_center">
			<view class="r_b_l w_flex_center">
				<view v-if="rankNo" class="r_b_l1">
					no.{{rankNo}}+
				</view>
				<view v-else class="r_b_l1">
					暂无排名
				</view>
				<image class="r_b_l2" :src="$cdn + headImg"></image>
				<view class="r_b_l3">
					{{nickName}}
				</view>
			</view>
			<view v-if="selectIndex === 0" class="r_b_r">
				{{ropeNumber}}
			</view>
			<view v-else class="r_b_r">
				{{ropeSecond}}
			</view>
		</view>
		<w-picker :visible.sync="arearVisible" mode="selector" @confirm="onConfirmArear($event)" :value="arearRegion"
			default-type="name" :options="arearOptions" ref="selector">
			<view class="r_c">
				请选择地域
			</view>
		</w-picker>
		<w-picker :visible.sync="timeVisible" mode="selector" @confirm="onConfirmTime($event)" :value="timeRegion"
			default-type="name" :options="timeOptions" ref="selector">
			<view class="r_c">
				请选择时段
			</view>
		</w-picker>
		<uni-popup ref="popup" type="center">
			<view class="popup_t" :style="'background-image: url('+ shareBackImg +');'" id="poster">
				<view class="popup_t_t">
					<view class="popup_t_t1">
						跳绳圈的
					</view>
					<view class="popup_t_t2">
						健康导师
					</view>
					<view class="popup_t_t3">
						来到神比孖良的<text>100</text>天
					</view>
				</view>
				<view class="popup_t_m">
					<view class="popup_t_m_t w_flex_center">
						<image class="popup_t_m_t_l" :src="$cdn + headImg"></image>
						<!-- <image class="popup_t_m_t_l" :src="androidImg"></image> -->
						<view class="popup_t_m_t_r">
							<view class="popup_t_m_t_r_t">{{nickName}}</view>
							<view class="popup_t_m_t_r_b">每周运动3-4天</view>
						</view>
					</view>
					<view class="popup_t_m_m w_flex_center">
						<view class="popup_t_m_m_s">
							<view class="popup_t_m_m_s_t">{{ropeNumber}}</view>
							<view class="popup_t_m_m_s_b">跳绳记录（个）</view>
						</view>
						<view class="popup_t_m_m_s">
							<view class="popup_t_m_m_s_t">{{ropeSecond}}</view>
							<view class="popup_t_m_m_s_b">跳绳时长（分）</view>
						</view>
					</view>
				</view>
				<view class="text-line"></view>
				<view class="popup_t_b w_flex_center">
					<view class="popup_t_b_l">
						<view class="popup_t_b_l_t">神比孖良APP</view>
						<view class="popup_t_b_l_b">快来下载我一起跳绳吧</view>
					</view>
					<image class="popup_t_b_r" :src="androidImg"></image>
				</view>
			</view>

			<view class="popup_b w_flex_center">
				<view :msg="1" @click="renderScript.changeType1" class="popup_b_l w_flex_center">
					<text class="iconfont">&#xe681;</text>保存图片
				</view>
				<view class="lines"></view>
				<view :msg="2" @click="renderScript.changeType2" class="popup_b_r w_flex_center">
					<text class="iconfont">&#xe65c;</text>分享微信
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import html2canvas from 'html2canvas'
	import common from "../../static/js/common";
	export default {
		mixins: [MescrollMixin],
		data() {
			return {
				backImg: this.$cdn + '/static/ranking.png',
				timeVisible: false,
				timeRegion: '今日',
				timeOptions: [{
					"label": '今日',
					"value": "0"
				}, {
					"label": '本周',
					"value": '1'
				}, {
					"label": '本月',
					"value": '2'
				}, {
					"label": '本年度',
					"value": '3'
				}],
				arearVisible: false,
				arearRegion: '全国',
				arearOptions: [{
					"label": '本省',
					"value": "0"
				}, {
					"label": '本市',
					"value": '1'
				}, {
					"label": '本区',
					"value": '2'
				}, {
					"label": '全国',
					"value": null
				}],
				selectIndex: 0,
				upOption: {
					page: {
						size: 10
					},
					noMoreSize: 1,
					textNoMore: "我也是有底线的~",
					empty: {
						icon: '/static/images/empty/default.png'
					},
				},
				dataList: [],
				areaType: null,
				timeType: 0,
				headImg: '',
				nickName: '',
				rankNo: '',
				ropeSecond: 0,
				ropeNumber: 0,
				androidImg: this.$cdn + '/app/android/shbml.png',
				base64: '',
				shareBackImg: this.$cdn + '/static/ranking-share-back.png'
			}
		},
		onShow() {
			this.loadDataList({
				num: 1,
				size: 10
			})
		},
		methods: {
			onConfirmTime(event) {
				console.log(event);
				this.timeRegion = event.result
				this.timeType = event.value
				this.loadDataList({
					num: 1,
					size: 10
				})
			},
			onConfirmArear(event) {
				console.log(event);
				this.arearRegion = event.result
				this.areaType = event.value
				this.loadDataList({
					num: 1,
					size: 10
				})
			},
			handleShare() {
				this.$refs.popup.open();
			},
			async loadDataList(e) {
				const res = await this.$get('/rope-device/rank', {
					currentPage: e.num,
					pageSize: e.size,
					areaType: this.areaType,
					timeType: this.timeType,
					type: this.selectIndex,
					uuid: this.$store.state.device.uuid,
					// uuid: 'f1f202414231be2cff0df70100000000000000000000f2f1'
				}, {}, () => {
					this.mescroll.endErr()
				});
				this.headImg = res.data.ropeDeviceData.headImg;
				this.nickName = res.data.ropeDeviceData.nickName;
				this.rankNo = res.data.rankNo;
				if (this.timeType == 0) {
					this.ropeSecond = res.data.ropeDeviceData.daySeconds;
					this.ropeNumber = res.data.ropeDeviceData.dayNum;
				}
				if (this.timeType == 1) {
					this.ropeSecond = res.data.ropeDeviceData.weekSeconds;
					this.ropeNumber = res.data.ropeDeviceData.weekNum;
				}
				if (this.timeType == 2) {
					this.ropeSecond = res.data.ropeDeviceData.monthSeconds;
					this.ropeNumber = res.data.ropeDeviceData.monthNum;
				}
				if (this.timeType == 3) {
					this.ropeSecond = res.data.ropeDeviceData.yearSeconds;
					this.ropeNumber = res.data.ropeDeviceData.yearNum;
				}
				let curPageData = res.data.list;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				if (e.num === 1) this.dataList = [];
				this.dataList = this.dataList.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
				// this.mescroll.endBySize(1, 1);
			},
			handleSelect(index) {
				this.selectIndex = index
				this.loadDataList({
					num: 1,
					size: 10
				})
			},
			showLoading(){
				uni.showLoading({
					title: '加载中'
				})
			},
			// 接收renderjs发回的数据
			receiveData(val) {
				this.base64 = val.img64
				let types = val.types
				var that = this
				var bitmap = new plus.nativeObj.Bitmap();
				bitmap.loadBase64Data(val.img64, function() {
					bitmap.save("DCIM/a.jpg", {
						overwrite: true
					}, function(i) {
						uni.hideLoading()
						if (types === 2) {
							uni.share({
								provider: "weixin",
								scene: "WXSceneSession",
								type: 2,
								imageUrl: i.target,
								success: function(res) {
									console.log("success:" + JSON.stringify(res));
									// common.showToast("分享成功")
									that.$refs.popup.close();
								},
								fail: function(err) {
									console.log("fail:" + JSON.stringify(err));
									common.showToast("已取消分享")
								}
							});
						}
						if (types === 1) {
							uni.saveImageToPhotosAlbum({
								filePath: i.target,
								success: function() {
									console.log('save success');
									common.showToast("保存成功")
									that.$refs.popup.close();
								}
							});
						}
					}, function(e) {
						console.log('保存图片失败：' + JSON.stringify(e));
					});
				}, function(e) {
					console.log('绘制图片失败：' + JSON.stringify(e));
				});
			}
		}
	}
</script>

<script module="renderScript" lang="renderjs">
	import html2canvas from 'html2canvas';
	export default {
		data() {
			return {

			}
		},
		methods: {
			changeType1(e, ownerVm) {
				ownerVm.callMethod('showLoading')
				this.receiveMsg(e, ownerVm, 1)
			},
			changeType2(e, ownerVm) {
				ownerVm.callMethod('showLoading')
				this.receiveMsg(e, ownerVm, 2)
			},
			// 发送数据到逻辑层
			receiveMsg(e, ownerVm, types) {
				const dom = document.getElementById('poster')
				html2canvas(dom, {
					width: dom.clientWidth, //dom 原始宽度
					height: dom.clientHeight,
					scrollY: 0, // html2canvas默认绘制视图内的页面，需要把scrollY，scrollX设置为0
					scrollX: 0,
					useCORS: true, //支持跨域，但好像没什么用
				}).then((canvas) => {
					// 将生产的canvas转为base64图片3
					ownerVm.callMethod('receiveData', {
						img64: canvas.toDataURL('image/png'),
						types: types
					})
				});
			}
		}
	};
</script>



<style lang="scss" scoped>
	.popup_t {
		width: 600rpx;
		height: 920rpx;
		// background: #409eff;
		border-radius: 20rpx;
		margin-bottom: 30rpx;
		background-repeat: no-repeat;
		background-size: 100% 100%;

		.popup_t_b {
			margin-left: 64rpx;
			margin-right: 58rpx;
			justify-content: space-between;

			.popup_t_b_l {
				.popup_t_b_l_t {
					font-size: 36rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-bottom: 26rpx;
				}

				.popup_t_b_l_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;
				}
			}

			.popup_t_b_r {
				width: 140rpx;
				height: 140rpx;
			}
		}

		.text-line {
			width: 510rpx;
			height: 1rpx;
			background: #FF8A2A;
			border: 1px solid #FF8A2A;
			margin: 0 auto;
			margin-top: 60rpx;
			margin-bottom: 40rpx;
		}

		.popup_t_t {
			padding-top: 80rpx;
			padding-left: 40rpx;
			line-height: 70rpx;

			.popup_t_t1 {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
			}

			.popup_t_t2 {
				font-size: 48rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
			}
			.popup_t_t3{
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				text{
					color: #EAFC20;
				}
			}
		}

		.popup_t_m {
			margin-top: 34rpx;
			// background: #ffffff;

			.popup_t_m_t {
				margin-left: 55rpx;

				.popup_t_m_t_l {
					width: 120rpx;
					height: 120rpx;
					border-radius: 50%;
					margin-right: 24rpx;
				}

				.popup_t_m_t_r {
					.popup_t_m_t_r_t {
						font-size: 36rpx;
						font-family: Source Han Sans CN;
						font-weight: bold;
						color: #000000;
					}

					.popup_t_m_t_r_b {
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						font-weight: 400;
						color: #969696;
					}
				}
			}

			.popup_t_m_m {
				margin-left: 54rpx;
				margin-top: 58rpx;

				.popup_t_m_m_s {
					margin-right: 90rpx;

					.popup_t_m_m_s_t {
						font-size: 40rpx;
						font-family: Arial;
						font-weight: bold;
						color: #000000;
						margin-bottom: 24rpx;
					}

					.popup_t_m_m_s_b {
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						font-weight: 400;
						color: #969696;
					}
				}
			}
		}
	}

	.popup_b {
		width: 602rpx;
		height: 82rpx;
		background: #FFFFFF;
		border: 2px solid #FFFFFF;
		border-radius: 20rpx;
		justify-content: space-around;
		margin: 0 auto;

		.lines {
			width: 1rpx;
			height: 22rpx;
			border: 1px solid #000000;
			opacity: 0.2;
		}

		.iconfont {
			font-size: 40rpx;
			margin-right: 10rpx;
		}

		font-size: 26rpx;
		font-family: PingFang SC;
		font-weight: 400;
		color: #000000;
		// line-height: 43rpx;
	}

	.r_c {
		font-size: 28rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #000000;
		// line-height: 80rpx;
	}

	.r_b {
		width: 100%;
		// height: 95rpx;
		background: #FFFFFF;
		box-shadow: 0rpx 5rpx 8rpx 0rpx rgba(51, 51, 51, 1);
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 20rpx 0;
		padding-left: 42rpx;
		padding-right: 79rpx;
		justify-content: space-between;

		.r_b_l1 {
			font-size: 28rpx;
			font-family: Arial;
			font-weight: bold;
			color: #FF712D;
		}

		.r_b_l2 {
			width: 60rpx;
			height: 60rpx;
			border-radius: 50%;
			margin-left: 32rpx;
			margin-right: 20rpx;
		}

		.r_b_l3 {
			font-size: 26rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;
		}

		.r_b_r {
			font-size: 26rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;
		}
	}

	.r_m_m_m {


		.r_m_m_m_s {
			justify-content: space-between;
			margin: 0 30rpx;
			margin-right: 45rpx;
			margin-bottom: 30rpx;
		}

		.app_t_i {
			width: 60rpx;
			height: 60rpx;
			border-radius: 50%;
			margin-right: 20rpx;
		}

		.r_m_m_m_s_l_l {
			width: 80rpx;
			height: 50rpx;
			margin-right: 18rpx;
			font-size: 28rpx;
			font-family: Arial;
			font-weight: bold;
			color: #333333;
			background-size: 100% 100%;
			background-repeat: no-repeat;
			line-height: 50rpx;
			text-align: center;
		}

		text {
			font-size: 26rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;
		}

		.r_m_m_m_s_r {
			font-size: 26rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;
		}
	}

	.ranking {
		background: #F6F6F6;
		height: 100vh;
	}

	.r_m_m_t2 {
		background: #F6F6F6;
		border-radius: 35rpx;
		margin: 30rpx 30rpx;
		font-size: 26rpx;
		font-family: PingFang SC;
		font-weight: bold;
		color: #969696;

		.single {
			width: 50%;
			padding: 20rpx 0;
		}

		.line {
			width: 1rpx;
			height: 30rpx;
			border: 1px solid #333333;
			opacity: 0.32;
		}

		.iconfont {
			font-size: 30rpx;
			margin-right: 20rpx;
			color: #969696;
			font-weight: normal;
		}
	}

	.r_m {
		width: 100%;
		height: 500rpx;
		background-repeat: no-repeat;
		background-size: 100% 100%;

		.r_m_t {
			justify-content: space-between;
			margin: 0 30rpx;
			padding-top: 68rpx;

			.left {
				font-size: 44rpx;
				color: #ffffff;
			}

			.right {
				font-size: 44rpx;
				color: #ffffff;
			}
		}

		.r_m_m {
			background: #ffffff;
			border-radius: 30rpx;
			margin: 0 30rpx;
			margin-top: 300rpx;
			text-align: center;
			overflow: hidden;

			.r_m_m_t {
				.single {
					width: 50%;
					font-size: 32rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;
					padding: 30rpx 0;
					background: #EEEEEE;
				}

				.active {
					background: #FFFFFF;
					font-weight: bold;
				}
			}

		}
	}
</style>