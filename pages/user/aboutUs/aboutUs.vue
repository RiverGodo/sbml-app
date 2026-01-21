<template>
	<view class="au">
		<view class="au_t">
			<image :src="$cdn + '/static/login.png'" mode="widthFix" class="logo" />
			<view @click="getRegeo" class="au_t1">跳绳运动、便捷购物</view>
			<view class="au_t2">就在神比孖良</view>
		</view>
		<view class="au_m">
			<!-- 	<view @click="$util.msg('敬请期待')" class="au_m_s w_flex_center">
				<view class="au_m_s_l">
					去评分
				</view>
				<text class="iconfont">&#xe601;</text>
			</view> -->
			<view @click="navTo('/pages/user/aboutUs/cooperate')" class="au_m_s w_flex_center">
				<view class="au_m_s_l">
					商务合作
				</view>
				<text class="iconfont">&#xe601;</text>
			</view>
			<view @click="navToAgreementDetail(9)" class="au_m_s w_flex_center">
				<view class="au_m_s_l">
					服务协议
				</view>
				<text class="iconfont">&#xe601;</text>
			</view>
			<view @click="navToAgreementDetail(10)" class="au_m_s w_flex_center">
				<view class="au_m_s_l">
					隐私政策
				</view>
				<text class="iconfont">&#xe601;</text>
			</view>
			<!-- #ifdef APP-PLUS -->
			<view @click="getUpApk()" class="au_m_s w_flex_center">
				<view class="au_m_s_l">
					版本更新
				</view>
				<text class="iconfont">&#xe601;</text>
			</view>
			<!-- #endif -->
		</view>
		<view class="au_b">
			Copyright@2023</br>
			神比孖良 版权所有
		</view>
	</view>
</template>

<script>
	import amap from '@/static/js/amap-wx.js';
	export default {
		data() {
			return {
				amapPlugin: null,
				key: 'fec12bda37ad3a1d635fe372c1411884',
				addressName: '',
				weather: {
					hasData: false,
					data: []
				}
			}
		},
		onLoad() {
			uni.hideLoading();
			this.amapPlugin = new amap.AMapWX({
				key: this.key
			});
		},
		methods: {
			//打开协议
			navToAgreementDetail(type) {
				this.navTo('/pages/user/agreement/service?id=' + type)
			},
			getRegeo() {
				uni.showLoading({
					title: '获取信息中'
				});
				this.amapPlugin.getRegeo({
					success: (data) => {
						console.log(data)
						this.addressName = data[0].name;
						uni.hideLoading();
					},
					fail: (err) => {
						console.log(err)
						uni.hideLoading();
					}
				});
			},
			getUpApk() {
				// 获取本地应用资源版本号
				plus.runtime.getProperty(plus.runtime.appid, (inf) => {
					// console.log(Vue.prototype.systemInfo.platform);
					//获取服务器的版本号
					this.$get('/version/check', {
						platform: Vue.prototype.systemInfo.platform,
						version: inf.version
					}).then(res => {
						console.log(res, inf.version);
						//判断后台返回版本号是否大于当前应用版本号 && 是否发行 （上架应用市场时一定不能弹出更新提示）
						if (res.data.v > inf.version) {
							//如果是wgt升级，并且是静默更新 （注意！！！ 如果是手动检查新版本，就不用判断静默更新，请直接跳转更新页，不然点击检查新版本后会没反应）
							let desc = {
								describe: res.data.content,
								edition_url: this.$cdn + "/app/android/shbml.apk",
								edition_force: res.data.editionForce ? 1 : 0,
								package_type: 0,
								edition_issue: 1,
								edition_number: res.data.version,
								edition_name: res.data.v,
								edition_silence: 0
							}
							//跳转更新页面 （注意！！！如果pages.json第一页的代码里有一打开就跳转其他页面的操作，下面这行代码最好写在setTimeout里面设置延时3到5秒再执行）
							uni.navigateTo({
								url: '/uni_modules/rt-uni-update/components/rt-uni-update/rt-uni-update?obj=' +
									JSON.stringify(desc)
							});
						} else {
							this.$util.msg('已是最新版本')
						}
					})
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.au {
		.au_b {
			font-size: 14px;
			font-family: PingFang SC;
			font-weight: 500;
			color: #939CA8;
			// opacity: 0.5;
			text-align: center;
			margin-top: 200rpx;
			line-height: 40rpx;
		}

		.au_m {
			margin: 0 38rpx;
			padding-top: 166rpx;

			.au_m_s {
				justify-content: space-between;
				margin-bottom: 60rpx;

				.au_m_s_l {
					font-size: 28rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
				}
			}
		}

		.au_t {
			text-align: center;
			padding-top: 165rpx;

			.logo {
				width: 160rpx;
				height: 160rpx;
				margin: 0 auto;
			}

			.au_t1 {
				font-size: 28rpx;
				font-family: PingFang SC;
				font-weight: 500;
				color: #939CA8;
				opacity: 0.5;
				margin-top: 31rpx;
				margin-bottom: 20rpx;
			}

			.au_t2 {
				font-size: 48rpx;
				font-family: PingFang SC;
				font-weight: bold;
				color: #8E91A1;
			}
		}
	}
</style>