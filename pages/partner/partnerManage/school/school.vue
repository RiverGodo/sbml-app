<template>
	<view class="school">
		<view :style="'background-image: url('+ backImg +');'" class="school_t">
			<view class="school_t_t">
				{{area}}
			</view>
			<view class="school_t_b">
				{{new Date(time).getTime() | friendDate('Y-m-d')}}
			</view>
		</view>
		<view class="school_m">
			<mescroll-uni height="74%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption"
				@up="loadData">
				<view v-for="(item,index) in list" :key="index" class="school_m_s ">
					<view class="sc_t w_flex_center">
						<view class="school_m_s_l">
							<text class="iconfont">&#xe66f;</text>
						</view>
						<view class="school_m_s_c">
							<view class="school_m_s_c_t">
								{{item.name}}
							</view>
							<view class="school_m_s_c_b">
								{{item.mode === 0 ? '押金模式' : '免押模式'}}
							</view>
						</view>
					</view>

					<view class="school_m_s_r w_flex_center">
						<view @click="techerExamine(item.id)" class="school_m_s_r_b">
							教师审核
						</view>
						<view @click="openWind(item.name,item.mode,item.id)" class="school_m_s_r_b">
							我的二维码
						</view>
						<view
							@click="navTo('/pages/partner/partnerManage/grade/grade?id=' + item.id + '&name=' + item.name)"
							class="school_m_s_r_b">
							管理
						</view>
						<view @click="deleteSchool(item.id)" class="school_m_s_r_b">
							删除
						</view>
					</view>
				</view>
			</mescroll-uni>
		</view>
		<view @click="navTo('/pages/partner/partnerManage/school/addSchool?area=' + area)" class="school_b">
			添加学校
		</view>
		<uni-popup ref="popup" type="center">
			<view :style="'background-image: url('+ addbackImg +');'" class="popup_c">
				<view class="popup_c_m">
					<uqrcode class="popup_c_m_code" ref="uqrcode" size="230" canvas-id="qrcode" :value="linkUrl">
					</uqrcode>
				</view>
				<view class="popup_c_b">
					<view class="pcl">“</view>
					<view class="popup_c_b_t">{{school}}</view>
					<view class="popup_c_b_b">微信扫码或识别图中二维码绑定班级</view>
					<view class="pcr">”</view>
				</view>
			</view>
			<view @click="saveImg()" class="popup_b">保存二维码</view>
		</uni-popup>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import common from "../../../../static/js/common";
	export default {
		mixins: [MescrollMixin],
		data() {
			return {
				backImg: this.$cdn + '/static/school_top.png',
				addbackImg: this.$cdn + '/static/add-school-back.png',
				upOption: {
					page: {
						size: 9999
					},
					noMoreSize: 1,
					textNoMore: "我也是有底线的~",
					empty: {
						icon: '/static/images/empty/default.png'
					},
				},
				list: [],
				area: '',
				time: '',
				school: '',
				linkUrl: ''
			}
		},
		onLoad(options) {
			if (options.area) {
				this.area = options.area
			}
			if (options.time) {
				this.time = options.time
			}
		},
		onShow() {
			this.refresh()
		},
		methods: {
			saveImg() {
				this.$refs.uqrcode.save({
					success: (res) => {
						console.log(res);
						uni.showToast({
							icon: 'success',
							title: '保存成功'
						});
						this.$refs.popup.close()
					}
				});
			},
			techerExamine(id){
				this.navTo('/pages/partner/partnerManage/school/teacher?schoolId=' + id)
			},
			openWind(school, mode, id) {
				this.school = school
				if (mode === 1) {
					this.linkUrl = this.$urlHead + '/pages/uploadData/uploadData?area=' + this.area + '&school=' + this
						.school + '&schoolId=' + id
				} else {
					this.linkUrl = this.$urlHead + '/pages/wx/receipt/receipt?area=' + this.area + '&school=' + this
						.school + '&schoolId=' + id
				}
				this.$refs.popup.open()
			},
			refresh() {
				this.mescroll && this.mescroll.resetUpScroll(false)
			},
			deleteSchool(id) {
				var that = this
				uni.showModal({
					title: '提示',
					content: '确定删除学校？',
					success: async function(res) {
						if (res.confirm) {
							const res2 = await that.$post('/school/deleteSchool', {
								id
							})
							common.showToast('删除成功')
							that.refresh()
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				});
			},
			async loadData(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
					area: this.area
				}
				const res = await this.$get('/school/school', param, {}, () => {
					this.mescroll.endErr()
				});
				let curPageData = res.data;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				this.total = totalSize;
				if (e.num === 1) this.list = [];
				this.list = this.list.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			},
		}
	}
</script>

<style lang="scss" scoped>
	// page {
	// 	background: #F6F6F6;
	// }
	.popup_c_b {
		margin: 0 45rpx;
		margin-top: 52rpx;
		position: relative;

		.pcl {
			font-size: 96rpx;
			font-family: SimHei;
			font-weight: 400;
			color: #FFFFFF;
			display: flex;
			height: 30rpx;
			width: 35rpx;
			position: absolute;
			left: -56rpx;
			top: -32rpx;
		}

		.popup_c_b_t {
			font-size: 48rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			text-align: center;
			margin-bottom: 32rpx;
		}

		.popup_c_b_b {
			font-size: 22rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #FFFFFF;
			text-align: center;
		}

		.pcr {
			font-size: 96rpx;
			font-family: SimHei;
			font-weight: 400;
			color: #FFFFFF;
			text-align: right;
			height: 30rpx;
			width: 35rpx;
			position: absolute;
			right: 0;
		}
	}

	.popup_c {
		background-repeat: no-repeat;
		background-size: 100% 100%;
		width: 584.3rpx;
		height: 803.1rpx;
		padding-top: 30rpx;

		.popup_c_m {
			width: 518rpx;
			height: 518rpx;
			background: #FFFFFF;
			border: 2px solid #F1F1F1;
			border-radius: 20rpx;
			overflow: hidden;
			margin: 0 auto;
			position: relative;
		}

		.popup_c_m_code {
			position: absolute;
			left: 0;
			right: 0;
			top: 0;
			bottom: 0;
			margin: auto;
		}
	}

	.popup_b {
		width: 580rpx;
		height: 84rpx;
		background: #FF6E2E;
		border: 1px solid #FF6E2E;
		border-radius: 40rpx;
		margin: 0 auto;
		margin-top: 52rpx;
		font-size: 30rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		line-height: 84rpx;
		text-align: center;
	}

	.sc_t {
		padding-bottom: 44rpx;
		border-bottom: 1px solid #F1F1F1;
		padding-left: 33rpx;
		padding-right: 40rpx;
	}

	.school {
		background: #F6F6F6;
	}

	.school_b {
		width: 690rpx;
		height: 80rpx;
		background: #FF6E2E;
		border-radius: 40rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 30rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		margin: 0 auto;
		// margin-top: 30rpx;
	}

	.school_m {
		margin-top: -70rpx;

		.school_m_s_r {
			margin-left: auto;
			padding-top: 14rpx;
			justify-content: flex-end;
			margin-right: 36rpx;

			.school_m_s_r_b {
				// width: 100rpx;
				// height: 50rpx;
				border: 1px solid #969696;
				border-radius: 25rpx;
				text-align: center;
				margin-left: 20rpx;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				line-height: 46rpx;
				padding: 0 24rpx;
			}
		}

		.school_m_s {
			background: #FFFFFF;
			border-radius: 30rpx;
			margin: 0 30rpx;
			margin-bottom: 41rpx;
			// padding: 40rpx 0;
			// padding-left: 33rpx;
			// padding-right: 40rpx;
			padding-top: 40rpx;
			padding-bottom: 14rpx;

			.school_m_s_l {
				width: 70rpx;
				height: 70rpx;
				background: #FF6E2E;
				border-radius: 50%;
				text-align: center;
				margin-right: 22rpx;

				.iconfont {
					color: #FFFFFF;
					line-height: 70rpx;
					font-size: 30rpx;
				}
			}

			.school_m_s_c {
				.school_m_s_c_t {
					font-size: 30rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
				}

				.school_m_s_c_b {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: normal;
					color: #969696;
				}
			}
		}
	}

	.school_t {
		background-repeat: no-repeat;
		background-size: 100% 100%;
		height: 340rpx;
		padding-left: 60rpx;

		.school_t_t {
			font-size: 48rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			padding-top: 95rpx;
			margin-bottom: 30rpx;
		}

		.school_t_b {
			font-size: 36rpx;
			font-family: Arial;
			font-weight: 400;
			color: #FFFFFF;
		}
	}
</style>