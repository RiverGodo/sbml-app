<template>
	<view class="apm">
		<head-nav textContent="成为合伙人" :deafultType="2" :backUrl="true" :isBackShow="true"></head-nav>
		<view :style="'background-image: url('+ backImg +');'" class="apm_t">
			<view class="apm_t_t">
				<view class="apm_t_t1">
					神比马良
				</view>
				<view class="apm_t_t2">
					区域合伙人 赚钱好项目
				</view>
			</view>
			<view class="apm_t_m">
				<view class="apm_t_m_t">
					2023年创业新风口
				</view>
				<view class="apm_t_m_s">
					<input :adjust-position="false" type="number" placeholder="输入手机号码" v-model="phone" />
				</view>
				<view class="apm_t_m_s w_flex_center">
					<input :adjust-position="false" type="number" placeholder="输入验证码" v-model="code" />
					<mix-code action="reg" :phone="phone" :class="phone ? 'mixcode' : 'mixcode-none'"></mix-code>
				</view>
				<view @click="visible = true" class="apm_t_m_s w_flex_center">
					<text v-if="regionStr" style="color: #000000;" class="apm_t_m_s_t">{{regionStr}}</text>
					<text v-else class="apm_t_m_s_t">选择省/市/区</text>
					<text class="iconfont">&#xe601;</text>
				</view>
				<!-- 	<view class="apm_t_m_r">
					<label @click="radio = true" class="radio">
						<radio color="#FF6E2E" /><text>我已阅读并同意<text
								@click="navTo('/pages/user/agreement/service?id=11')"
								style="color: #FF6E2E;">《代理协议》</text></text>
					</label>
				</view> -->
				<view @click="handleAdd()" class="apm_t_m_s apm_o">
					前景好分成
				</view>
				<view @click="$refs.popupb.open()" class="apm_t_m_s apm_w">
					合作咨询电话
				</view>
			</view>
			<view class="apm_t_l w_flex_center">
				<view class="apm_t_l_s"></view>
				<text>机会有限 马上申请</text>
				<view class="apm_t_l_s"></view>
			</view>
			<view class="apm_t_b">
				<view class="apm_t_b_t">合伙人入驻疑问</view>
				<view class="apm_t_b_s">
					<view class="apm_t_b_s_t w_flex_start">
						<view class="ask">问</view>
						<text>什么是区域合伙人？</text>
					</view>
					<view class="apm_t_b_s_b w_flex_start">
						<view class="answer">答</view>
						<text>区域合伙人就是经充分了解神比马良公司的商业模式及经营事项后，同意参与神比马良公司渠道业务合作的城市或社区的合作商</text>
					</view>
				</view>
				<view class="apm_t_b_s">
					<view class="apm_t_b_s_t w_flex_start">
						<view class="ask">问</view>
						<text>什么是区域合伙人？</text>
					</view>
					<view class="apm_t_b_s_b w_flex_start">
						<view class="answer">答</view>
						<text>区域合伙人就是经充分了解神比马良公司的商业模式及经营事项后，同意参与神比马良公司渠道业务合作的城市或社区的合作商</text>
					</view>
				</view>
				<view class="apm_t_b_s">
					<view class="apm_t_b_s_t w_flex_start">
						<view class="ask">问</view>
						<text>什么是区域合伙人？</text>
					</view>
					<view class="apm_t_b_s_b w_flex_start">
						<view class="answer">答</view>
						<text>区域合伙人就是经充分了解神比马良公司的商业模式及经营事项后，同意参与神比马良公司渠道业务合作的城市或社区的合作商</text>
					</view>
				</view>
			</view>
			<view class="apm_t_bb"></view>
		</view>
		<w-picker :visible.sync="visible" mode="region" :value="defaultRegion" default-type="value" :hide-area="false"
			@confirm="regionPicker($event)" ref="region"></w-picker>
		<uni-popup ref="popupb" type="bottom">
			<view class="popupb">
				<view class="popupb_t">
					合作咨询电话
				</view>
				<view class="popupb_m">
					<view v-for="(item,index) of phoneList" :key="index" class="popupb_m_s w_flex_center">
						<view class="popupb_m_s_l">{{item}}</view>
						<view @tap="call(item)" class="popupb_m_s_r">
							<text class="iconfont">&#xe633;</text>
							立即拨打
						</view>
					</view>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="popupc" type="center">
			<view :style="'background-image: url('+ centerImg +');'" class="popupc">
				<view class="popupc_t">
					提交成功
				</view>
				<view class="popupc_m">
					商务人员会联系您， 请耐心等待......
				</view>
				<view class="popupc_b w_flex_center">
					<view @click="$refs.popupc.close()" class="popupc_b_l">
						关闭
					</view>
					<view @click="$refs.popupc.close();navTo('/pages/partner/addPartner/applicationList')"
						class="popupc_b_r">
						申请记录
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	import common from '@/static/js/common.js';
	export default {
		data() {
			return {
				backImg: this.$cdn + '/static/add_partner_head.png',
				centerImg: this.$cdn + '/static/parter_center.png',
				phone: '',
				code: '',
				radio: true,
				defaultRegion: [], //省市区默认选择
				visible: false, //省市区选择展示状态
				regionStr: '', //省市区选择展示名称
				regionList: [], //省市区选择列表
				phoneList:[]
			}
		},
		created() {
			this.init();
		},
		methods: {
			async init(){
				const res = await this.$get('/partner/contactWays')
				this.phoneList = res.data
			},
			async handleAdd() {
				if (!this.radio) {
					common.showToast('请阅读并同意《代理协议》');
					return;
				}
				if (!this.phone) {
					common.showToast('请输入手机号');
					return;
				}
				if (!this.code) {
					common.showToast('请输入验证码');
					return;
				}
				if (!this.regionStr) {
					common.showToast('请选择省市区');
					return;
				}
				const res = await this.$post('/partner/applyProxy', {
					area: this.regionStr,
					code: this.code,
					phone: this.phone
				})
				this.phone = '',
				this.code = '',
				this.radio = true
				this.regionStr = ''
				this.$refs.popupc.open()
			},
			regionPicker(event) {
				// console.log(event);
				this.regionStr = event.result
			},
			call(phone) {
				uni.showToast({
					title: '经过您的授权，拨打电话可以直接联系我们成为合伙人。',
					duration: 5000,
					position:'top',
					icon:'none'
				});
				console.log('传入的电话', phone);
				uni.makePhoneCall({
					phoneNumber: phone,
					success() {
						console.log('拨打成功了');
					},
					fail() {
						console.log('拨打失败了');
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	// page {
	// 	background: #F6F6F6;
	// }
	.popupc {
		width: 460rpx;
		height: 525.4rpx;
		background-repeat: no-repeat;
		background-size: 100% 100%;
		text-align: center;

		.popupc_t {
			padding-top: 214rpx;
			margin-bottom: 40rpx;
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #333333;
		}

		.popupc_m {
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #969696;
			width: 260rpx;
			margin: 0 auto;
			margin-bottom: 50rpx;
		}

		.popupc_b {
			justify-content: center;

			.popupc_b_l {
				width: 180rpx;
				height: 80rpx;
				background: rgba(150, 150, 150, 0.1);
				border-radius: 40rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #969696;
				line-height: 80rpx;
				margin-right: 12rpx;
			}

			.popupc_b_r {
				width: 180rpx;
				height: 80rpx;
				background: #FF712D;
				border-radius: 40rpx;
				font-size: 32rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #FFFFFF;
				line-height: 80rpx;
				margin-left: 12rpx;
			}
		}
	}

	.popupb {
		background: #FFFFFF;
		border-radius: 40rpx 40rpx 0rpx 0rpx;
		padding-bottom: 42rpx;

		.popupb_t {
			text-align: center;
			padding-top: 38rpx;
			margin-bottom: 56rpx;
			font-size: 28rpx;
			font-family: PingFang SC;
			font-weight: bold;
			color: #000000;
		}

		.popupb_m {
			.popupb_m_s {
				margin: 0 30rpx;
				justify-content: space-between;
				margin-top: 40rpx;

				.popupb_m_s_l {
					font-size: 26rpx;
					font-family: PingFang SC;
					font-weight: 400;
					color: #000000;
					// line-height: 90rpx;
				}

				.popupb_m_s_r {
					// width: 180rpx;
					height: 50rpx;
					background: #FF6E2E;
					border-radius: 25rpx;
					font-size: 26rpx;
					font-family: PingFang SC;
					font-weight: 400;
					color: #FFFFFF;
					line-height: 50rpx;
					padding: 0 26rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}
		}
	}

	.apm {
		background: #F6F6F6;

		.apm_t_b_s {
			padding-bottom: 45rpx;
			border-bottom: 1px solid #E2E2E2;
			margin-bottom: 40rpx;
		}

		.apm_t_b_s:last-child {
			border: none;
			padding-bottom: 0;
			margin-bottom: 0;
		}

		.apm_t_b_s_t {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;

			text {
				line-height: 48rpx;
			}

			margin-bottom: 10rpx;
		}

		.apm_t_b_s_b {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;

			text {
				line-height: 48rpx;
			}
		}

		.ask {
			width: 40rpx;
			height: 40rpx;
			background: #FF6E2E;
			border-radius: 10rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #FFFFFF;
			line-height: 40rpx;
			text-align: center;
			margin-right: 20rpx;
			margin-top: 6rpx;
		}

		.answer {
			width: 40rpx;
			height: 40rpx;
			min-width: 40rpx;
			background: #1DAAEC;
			border-radius: 10rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #FFFFFF;
			line-height: 40rpx;
			text-align: center;
			margin-right: 20rpx;
			margin-top: 6rpx;
		}

		.apm_t_bb {
			width: 100%;
			height: 72rpx;
		}

		.apm_t_b {
			background: #FFFFFF;
			border-radius: 30rpx;
			margin: 0 30rpx;
			// margin-bottom: 72rpx;
			padding-left: 40rpx;
			padding-right: 45rpx;
			padding-bottom: 42rpx;

			.apm_t_b_t {
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				text-align: center;
				padding: 54rpx 0;
			}
		}

		.apm_t_l {
			margin: 0 auto;
			margin-top: 35rpx;
			margin-bottom: 30rpx;
			justify-content: center;

			.apm_t_l_s {
				width: 75rpx;
				height: 2rpx;
				background: #969696;
				border-radius: 1rpx;
			}

			text {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				margin: 0 13rpx;
			}
		}

		.apm_t_m_r {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			margin-bottom: 40rpx;
			margin-top: 40rpx;
		}

		.apm_t {
			background-repeat: no-repeat;
			background-size: 100% 692rpx;
			// background-height: 692rpx;

			.apm_t_t {
				text-align: center;
				padding-top: 144rpx;

				.apm_t_t1 {
					font-size: 60rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #FFFFFF;
					margin-bottom: 36rpx;
				}

				.apm_t_t2 {
					font-size: 32rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FFFFFF;
				}
			}

			.apm_t_m {
				background: #FFFFFF;
				border-radius: 30px;
				margin: 0 30rpx;
				margin-top: 102rpx;
				padding: 0 30rpx;
				padding-top: 50rpx;
				padding-bottom: 40rpx;

				.apm_t_m_t {
					text-align: center;
					font-size: 36rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-bottom: 50rpx;
				}

				.apm_t_m_s {
					border: 1px solid #E2E2E2;
					border-radius: 40px;
					height: 80rpx;
					line-height: 80rpx;
					margin-bottom: 30rpx;

					input {
						height: 100%;
						width: 100%;
						padding: 0 34rpx;
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						font-weight: 400;
					}
				}

				.apm_t_m_s_t {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					margin-left: 30rpx;
					margin-right: auto;
				}

				.iconfont {
					margin-right: 50rpx;
				}
			}
		}

		.apm_o {
			background: #FF6E2E;
			border-radius: 40rpx;
			text-align: center;
			border: 1px solid #FF6E2E !important;
			font-size: 32rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			margin-bottom: 20rpx !important;
		}

		.apm_w {
			background: #FFFFFF;
			border-radius: 40rpx;
			text-align: center;
			border: 1px solid #FF6E2E !important;
			font-size: 32rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FF6E2E;
			margin-bottom: 20rpx !important;
		}

		.mixcode {
			width: 184rpx;
			height: 70rpx;
			background: #FF6E2E;
			border-radius: 36rpx;
			text-align: center;
			margin-right: 5rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #FFFFFF;
			justify-content: center;
		}

		.mixcode-none {
			width: 184rpx;
			height: 70rpx;
			background: #E2E2E2;
			border-radius: 36rpx;
			text-align: center;
			margin-right: 5rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			justify-content: center;
		}
	}
</style>