<template>
	<view class="ui">
		<view @click="handleUploadImg()" class="ui_t">
			<img class="ui_t_i" :src="roupeData.headImg? ($cdn + roupeData.headImg) :  ($cdn + '/static/userInfo.png')"
				alt="">
			<view class="ui_t_r">
				<image :src="$cdn+'/static/camera.png'"></image>
			</view>
		</view>
		<view class="ui_m">
			<view class="ui_m_s w_flex_center">
				<text class="ui_m_l">
					昵称
				</text>
				<view class="ui_m_r">
					<input type="text" placeholder-class="place" placeholder="请输入昵称" value=""
						v-model="roupeData.nickName" />
				</view>
			</view>
			<view class="ui_m_s w_flex_center">
				<text class="ui_m_l">
					性别
				</text>
				<view class="ui_m_r w_flex_center">
					<radio-group @change="onChange">
						<radio color="#FC5C39" :checked="roupeData.sex === 0" value="0">男</radio>
						<radio style="margin-left: 20rpx;" color="#FC5C39" :checked="roupeData.sex === 1" value="1">女
						</radio>
					</radio-group>
				</view>
			</view>
			<view class="ui_m_s w_flex_center">
				<text class="ui_m_l">
					身高
				</text>
				<view class="ui_m_r w_flex_center">
					<input type="text" placeholder-class="place" placeholder="例：173cm" v-model="roupeData.height" />
				</view>
			</view>
			<view @click="$refs.calendar.open()" class="ui_m_s w_flex_center">
				<text class="ui_m_l">
					出生日期
				</text>
				<view class="ui_m_r">
					<view class="ui_m_r_t">{{roupeData.birthday ? roupeData.birthday : '请选择出生日期'}}<text class="iconfont">&#xe601;</text></view>
				</view>
			</view>
			<view class="ui_m_s w_flex_center">
				<text class="ui_m_l">
					运动爱好
				</text>
				<view class="ui_m_r">
					<input type="text" placeholder-class="place" placeholder="例：健身，跑步，爬山" v-model="roupeData.hobbit" />
				</view>
			</view>
			<view class="ui_m_s w_flex_center">
				<text class="ui_m_l">
					运动强度
				</text>
				<view class="ui_m_r">
					<view class="ui_m_r_t">{{strength}}</view>
				</view>
			</view>
			<view @click="navTo('/pages/uploadData/uploadData?linkUuid=' + device.uuid)" class="ui_m_s w_flex_center">
				<text class="ui_m_l">
					学校信息
				</text>
				<view class="ui_m_r w_flex_center">
					<view class="uni_m_r_l">
						<view class="ui_m_r_s">
							{{roupeData.area}}
						</view>
						<view class="ui_m_r_s">
							{{roupeData.school}}
						</view>
						<view class="ui_m_r_s">
							{{roupeData.name}}
						</view>
					</view>
					<text class="iconfont">&#xe601;</text>
				</view>
			</view>
		</view>
		<view @click="changeInfo()" class="ui_btn">保 存</view>
		<uni-calendar ref="calendar" :insert="false" :lunar="true" :start-date="'1990-1-1'" :end-date="'2024-5-20'"
			@confirm="changeData" :date="roupeData.birthday" />
		<!-- <mix-button class="btn" text="保存" :isConfirm="false" @onConfirm="changeInfo()"></mix-button> -->
	</view>
</template>

<script>
	import common from '@/static/js/common.js';
	export default {
		data() {
			return {
				device: this.$store.state.device,
				roupeData: {
					nickName: '',
					height: '',
					birthday: '',
					hobbit: '',
					sex: '',
					headImg: ''
				},
				strength: '',
			}
		},
		onShow() {
			this.checkLoop(this.device)
		},
		methods: {
			async checkLoop(e) {
				const res2 = await this.$get('/rope-device/searchRopeDataMsg', {
					uuid: e.uuid
				})
				console.log(e.uuid,JSON.stringify(res2));
				this.roupeData = res2.data
				const res3 = await this.$get('/rope-device-data/strength', {
					uuid: e.uuid
				})
				console.log(JSON.stringify(res3));
				this.strength = res3.data
			},
			onChange(event) {
				this.roupeData.sex = event.detail.value
			},
			async changeInfo() {
				let msgData = this.roupeData
				for (let i in msgData) {
					if(msgData[i] === null){
						delete msgData[i]
					}
				}
				const res4 = await this.$post('/rope-device-data/changeMsg', {
					...msgData,
					img: this.roupeData.headImg,
					uuid: this.device.uuid
				})
				// console.log(this.roupeData)
				common.showToast("保存成功");
			},
			handleUploadImg() {
				this.chooseImage((file) => {
					this.roupeData.headImg = file
				})
			},
			changeData(event) {
				this.roupeData.birthday = event.fulldate
				this.$forceUpdate();
			}
		}
	}
</script>

<style lang="scss" scoped>
	.ui_btn{
		width: 691rpx;
		height: 81rpx;
		background: #FF6E2E;
		border: 1px solid #E1E1E1;
		border-radius: 40rpx;
		text-align: center;
		font-size: 28rpx;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #FFFFFF;
		line-height: 81rpx;
		position: fixed;
		bottom: 22rpx;
		left: 0;
		right: 0;
		margin: auto;
	}

	.ui_m {
		padding-top: 100rpx;
		margin: 0 38rpx;

		.block {
			width: 24rpx;
			height: 24rpx;
		}

		.ui_m_r {
			text-align: right;
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
		}

		.ui_m_s {
			justify-content: space-between;

			input {
				text-align: right;
			}

			margin-bottom: 60rpx;

			.place {
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
			}

			.ui_m_r_t {
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
			}

			.ui_m_l {
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
			}
		}
	}

	.ui {
		padding-top: 73rpx;

		.ui_t {
			width: 200rpx;
			height: 200rpx;
			margin: 0 auto;
			position: relative;

			.ui_t_i {
				width: 100%;
				height: 100%;
				border-radius: 50%;
			}

			.ui_t_r {
				width: 64rpx;
				height: 64rpx;
				background: #FFFFFF;
				border-radius: 50%;
				box-shadow: 0px 2px 9px -1px rgba(0, 0, 0, 0.1);
				display: flex;
				align-items: center;
				justify-content: center;
				position: absolute;
				right: 0;
				bottom: 0;

				image {
					width: 32rpx;
					height: 32rpx;
				}
			}
		}
	}
</style>