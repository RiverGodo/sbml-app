<template>
	<view class="cooperate">
		<view class="cooperate_m">
			<view @click="navTo('/pages/auth/account/bindMobile')" class="cooperate_m_m w_flex_center">
				<view class="cooperate_m_l">
					绑定手机
				</view>
				<text v-if="userInfo.mobile" class="iconfont">+86 {{userInfo.mobile}} &#xe601;</text>
				<text v-else class="iconfont">请绑定手机号 &#xe601;</text>
			</view>
		<!-- 	<view class="cooperate_m_m w_flex_center">
				<view class="cooperate_m_l">
					换微信号
				</view>
				<text class="iconfont">danta19941230 &#xe601;</text>
			</view> -->
			<view @click="navTo('/pages/auth/account/logOff')" class="cooperate_m_m w_flex_center">
				<view class="cooperate_m_l">
					注销账号
				</view>
				<text class="iconfont">&#xe601;</text>
			</view>
			<view @click="logout" style="margin-bottom: 0;" class="cooperate_m_m w_flex_center">
				<view class="cooperate_m_l">
					退出当前账号
				</view>
				<text class="iconfont">&#xe601;</text>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex'
	export default {
		data() {
			return {
				
			}
		},
		computed: {
			...mapState(['userInfo'])
		},
		onShow() {
			this.$store.dispatch('getUserInfo');
		},
		methods: {
			async logout() {
				await this.$post('/user/logout');
				this.$store.commit('setDevice', {});
				this.$store.commit('logout');
				uni.reLaunch({
					url:"/pages/auth/login"
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.cooperate {
		background: #F6F6F6;
		height: 94vh;

		.cooperate_m {
			padding: 68rpx 0;
			padding-top: 68rpx;
			padding-left: 37rpx;
			padding-right: 57rpx;
			width: 100%;
			background: #FFFFFF;
		}

		.cooperate_m_m {
			justify-content: space-between;
			margin-bottom: 60rpx;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
		}
		.iconfont{
			font-size: 28rpx;
			// font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
		}
	}
</style>