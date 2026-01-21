<template>
	<view class="ld">
		<view class="ld_t">
			跳绳详情
		</view>
		<view class="ld_m">
			<view class="ld_m_s w_flex_center">
				<view class="ld_m_s_l">
					跳绳名称
				</view>
				<view class="ld_m_s_r">
					<input type="text" placeholder="请输入跳绳名称" @input="handleChangeValue" v-model="deviceData.nickName" />
				</view>
			</view>
			<view class="ld_m_s w_flex_center">
				<view class="ld_m_s_l">
					状态信息
				</view>
				<view v-if="uuid === device.uuid" class="ld_m_s_r">
					已连接
				</view>
				<view v-else class="ld_m_s_r">
					未连接
				</view>
			</view>
			<view class="ld_m_s w_flex_center">
				<view class="ld_m_s_l">
					选择操作
				</view>
				<view @click="removeRoop()" class="ld_m_s_r active">
					移除此跳绳
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex'
	import common from '../../static/js/common';
	export default {
		data() {
			return {
				name: '',
				uuid: '',
				deviceData: {}
			}
		},
		computed: {
			...mapState(['device'])
		},
		onLoad(options) {
			this.uuid = options.id
			this.init(options.id);
		},
		methods: {
			async init(id) {
				const res = await this.$get('/rope-device/searchRopeDataMsg', {
					uuid: id
				})
				this.deviceData = res.data
			},
			async handleChangeValue() {
				this.$util.debounce(async () => {
					const res2 = await this.$post('/rope-device-data/changeNickName', {
						nickName: this.deviceData.nickName,
						uuid: this.uuid
					})
					common.showToast("修改成功")
				}, 500)
			},
			removeRoop() {
				if (this.uuid === this.device.uuid) {
					uni.removeStorageSync("device_success")
					uni.closeBLEConnection({
						deviceId: this.device.deviceId
					})
				}
				let list = uni.getStorageSync("deviceList") ? JSON.parse(uni.getStorageSync("deviceList")) : []
				list = list.filter(item => item != this.uuid)
				uni.setStorageSync('deviceList', JSON.stringify(list))
				common.showToast('移出此跳绳成功')
				setTimeout(() => {
					this.back()
				}, 1000)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.ld {
		margin: 0 50rpx;
		margin-top: 70rpx;

		.ld_t {
			font-size: 48rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			margin-bottom: 70rpx;
		}

		.ld_m {
			.ld_m_s {
				margin-bottom: 78rpx;

				.ld_m_s_l {
					font-size: 32rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-right: auto;
				}

				.ld_m_s_r {
					font-size: 32rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #969696;
					text-align: right;
				}

				.active {
					color: #FF6A2F;
				}
			}
		}
	}
</style>