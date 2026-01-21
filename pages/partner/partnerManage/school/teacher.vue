<template>
	<view class="teacher">
		<view class="t_m">
			<mescroll-uni height="90%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption"
				@up="loadData">
				<view v-for="(item,index) of list" :key="index" class="t_m_s">
					<view class="t_m_s_t">
						<view class="t_m_s_t_t">{{item.name}} {{item.phone}}</view>
						<view class="t_m_s_t_m">{{item.area}}{{item.school}}</view>
					</view>
					<view class="t_m_s_b">
						<view v-if="item.reviewStatus === 2" class="t_m_s_b_s">不通过：{{item.backReason}}</view>
						<view v-if="item.reviewStatus === 1" class="t_m_s_b_s">审核通过</view>
						<view v-if="item.reviewStatus === 0" class="t_m_s_b_b w_flex_center">
							<view @click="showPopup(item.id)" style="margin-left: auto;" class="t_m_s_b_b_s">
								不通过
							</view>
							<view @click="handleSuccess(item.id)" class="t_m_s_b_b_s">
								通过
							</view>
						</view>
					</view>
				</view>
			</mescroll-uni>
		</view>
		<uni-popup ref="popup" type="center">
			<view class="p_m">
				<view class="p_m_t">
					驳回原因:
				</view>
				<textarea class="p_text" v-model="reseon" placeholder="请输入内容~~" />
				<view class="p_m_b w_flex_center">
					<view @click="$refs.popup.close()" class="p_m_b_l">
						取消
					</view>
					<view @click="handleBack()" class="p_m_b_r">
						确定
					</view>
				</view>
			</view>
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
				schoolId: '',
				test: false,
				reseon: '',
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
				checkId: ''
			}
		},
		onLoad(options) {
			this.schoolId = options.schoolId
		},
		methods: {
			showPopup(id) {
				this.checkId = id
				this.$refs.popup.open()
			},
			async loadData(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
					schoolId: this.schoolId
				}
				const res = await this.$get('/partner/myTeachers', param, {}, () => {
					this.mescroll.endErr()
				});
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				this.total = totalSize;
				if (e.num === 1) this.list = [];
				this.list = this.list.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			},
			handleBack() {
				if (!this.reseon) {
					common.showToast("请输入驳回理由")
					return
				}
				let prams1 = {
					applyId: this.checkId,
					success: false,
					reason: this.reseon
				}
				this.checkTeachers(prams1)
			},
			handleSuccess(id) {
				this.checkId = id
				let prams2 = {
					applyId: this.checkId,
					success: true
				}
				this.checkTeachers(prams2)
			},
			async checkTeachers(prams) {
				const res2 = await this.$post("/partner/checkTeachers", prams)
				common.showToast("审核完成")
				this.$refs.popup.close()
				this.loadData({
					num: 1,
					size: 9999
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.p_m {
		background: #FFFFFF;
		border-radius: 30rpx;
		padding: 30rpx;

		.p_m_b {
			margin-top: 28rpx;
			justify-content: space-around;

			.p_m_b_l {
				width: 215rpx;
				height: 80rpx;
				background: rgba(150, 150, 150, 0.1);
				border-radius: 40rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #969696;
				line-height: 80rpx;
				text-align: center;
			}

			.p_m_b_r {
				width: 215rpx;
				height: 80rpx;
				background: #FF712D;
				border-radius: 40rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #FFFEFE;
				line-height: 80rpx;
				text-align: center;
			}
		}

		.p_m_t {
			font-size: 32rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			line-height: 48rpx;
			margin-bottom: 20rpx;
		}

		.p_text {
			// width: 470rpx;
			// height: 219rpx;
			background: #F6F6F6;
			border-radius: 20rpx;
			padding: 27rpx;
		}
	}

	.teacher {
		background: #F6F6F6;
		min-height: 100vh;
		padding: 45rpx 0;

		.t_m_s {
			width: 690rpx;
			height: 265rpx;
			background: #FFFFFF;
			border-radius: 30rpx;
			margin: 0 auto;
			margin-bottom: 45rpx;
			padding: 0 30rpx;

			.t_m_s_t {
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				line-height: 56rpx;
				border-bottom: 2px solid #F6F6F6;
				padding: 30rpx 0;

				.t_m_s_t_m {
					font-size: 26rpx;
					color: #969696;
					font-weight: normal;
				}
			}

			.t_m_s_b_s {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				// line-height: 48rpx;
				margin-top: 30rpx;
			}

			.t_m_s_b_b {
				margin-top: 30rpx;
			}

			.t_m_s_b_b_s {
				border: 1px solid #969696;
				border-radius: 25rpx;
				padding: 0 20rpx;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				margin-left: 30rpx;
			}
		}
	}
</style>