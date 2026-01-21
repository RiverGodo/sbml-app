<template>
	<view class="student">
		<view v-if="studentList.length !== 0" class="s_t">
			共{{studentList.length}}人
		</view>
		<view v-if="studentList.length !== 0" class="s_m">
			<view v-for="(item,index) of studentList" :key="index" class="s_m_s w_flex_center">
				<image :src="$cdn + item.headImg" class="s_m_s_i" mode=""></image>
				<view class="s_m_s_c">
					<view class="s_m_s_c_t w_flex_center">
						{{item.name}}
						<view v-if="item.mode === 1" class="s_m_s_c_t_b">
							免押金
						</view>
						<view v-if="item.mode === 2" class="s_m_s_c_t_b">
							 商城购物
						</view>
					</view>
					<view class="s_m_s_c_b">
						{{new Date(item.createTime).getTime() | friendDate}}
					</view>
				</view>
				<view class="s_m_s_r">
					已看广告：<text>{{item.adViews}}</text>（次）
				</view>
			</view>
		</view>
		<mescrollEmpty :option="option" v-if="studentList.length === 0" />
	</view>
</template>

<script>
	import mescrollEmpty from "@/uni_modules/mescroll-uni/components/mescroll-empty/mescroll-empty";
	export default {
		components: {
			mescrollEmpty
		},
		data() {
			return {
				studentList: [],
				option: {
					icon: "/static/images/empty/default.png",
					tip: "此班级暂无学生"
				},
			}
		},
		onLoad(options) {
			this.init(options.className, options.gradeId)
			uni.setNavigationBarTitle({
				title:options.className
			})
		},
		methods: {
			async init(className, gradeId) {
				const res2 = await this.$get('/school/students', {
					className: className,
					gradeId: gradeId
				})
				this.studentList = res2.data
			}
		}
	}
</script>

<style lang="scss" scoped>
	.student {
		min-height: 100vh;
		background: #F6F6F6;
		padding-bottom: 30rpx;

		.s_t {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			padding: 30rpx;
		}

		.s_m_s {
			width: 690rpx;
			height: 120rpx;
			background: #FFFFFF;
			border-radius: 20rpx;
			margin: 0 auto;
			margin-bottom: 30rpx;

			.s_m_s_i {
				width: 80rpx;
				height: 80rpx;
				border-radius: 50%;
				margin-left: 28rpx;
				margin-right: 25rpx;
			}

			.s_m_s_r {
				margin-left: auto;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;

				// line-height: 48rpx;
				text {
					color: #FF6E2E;
				}
			}

			.s_m_s_c_b {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				line-height: 48rpx;
			}

			.s_m_s_c_t {
				// width: 89rpx;
				// height: 29rpx;
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				line-height: 48rpx;
			}

			.s_m_s_c_t_b {
				width: 97rpx;
				height: 37rpx;
				border: 1px solid #FB5A20;
				border-radius: 4rpx;
				text-align: center;
				background: rgba(251, 90, 32, 0.1);
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FF6E2E;
				line-height: 30rpx;
				margin-left: 10rpx;
			}
		}
	}
</style>