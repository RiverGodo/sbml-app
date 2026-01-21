<template>
	<view class="class">
		<mescroll-uni height="90%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption"
			@up="loadData">
			<view v-for="(item,index) in list" :key="index" class="class_m_s w_flex_center">
				<text class="class_m_s_l">
					{{item}}
				</text>
				<view class="class_m_s_r w_flex_center">
					<view @click="schoolStudent(item)" class="class_m_s_r_s">
						学生管理
					</view>
					<view @click="deleteGrade(index)" class="class_m_s_r_s">
						删除
					</view>
				</view>
			</view>
		</mescroll-uni>
		<view @click="navTo('/pages/partner/partnerManage/class/addClass?id=' + id)" class="class_b">
			添加班级
		</view>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import common from "../../../../static/js/common";
	export default {
		mixins: [MescrollMixin],
		data() {
			return {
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
				id: ''
			}
		},
		onLoad(options) {
			this.id = options.id
			uni.setNavigationBarTitle({
				title: options.name
			})
		},
		onShow() {
			this.refresh()
		},
		methods: {
			schoolStudent(item){
				this.navTo('/pages/partner/partnerManage/class/student?className=' + item + "&gradeId=" + this.id)
			},
			refresh() {
				this.mescroll && this.mescroll.resetUpScroll(false)
			},
			deleteGrade(index) {
				var that = this
				uni.showModal({
					title: '提示',
					content: '确定删除班级？',
					success: async function (res) {
						if (res.confirm) {
							const res2 = await that.$post('/school/deleteClass', {
								index,
								gradeId:that.id
							})
							common.showToast('删除成功')
							that.refresh()
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				})
			},
			async loadData(e) {
				let param = {
					currentPage: e.num,
					pageSize: e.size,
					id: this.id
				}
				const res = await this.$get('/school/classList', param, {}, () => {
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

	.class_b {
		width: 690rpx;
		height: 80rpx;
		background: #FF6E2E;
		border-radius: 40rpx;
		margin: 0 auto;
		text-align: center;
		font-size: 30rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		line-height: 80rpx;
		margin-top: 20rpx;
	}

	.class {
		padding-top: 42rpx;
		background: #F6F6F6;

		.class_m_s {
			height: 149rpx;
			background: #FFFFFF;
			border-radius: 30rpx;
			margin: 0 30rpx;
			margin-bottom: 40rpx;

			.class_m_s_l {
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				// line-height: 48rpx;
				margin-left: 44rpx;
			}

			.class_m_s_r {
				margin-left: auto;
				margin-right: 40rpx;

				.class_m_s_r_s {
					// width: 100rpx;
					height: 50rpx;
					border: 1px solid #969696;
					border-radius: 25rpx;
					text-align: center;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					line-height: 48rpx;
					margin-left: 20rpx;
					padding: 0 20rpx;
				}
			}
		}
	}
</style>