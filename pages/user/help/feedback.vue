<template>
	<view class="fb">
		<view class="fb_m">
			<view class="fb_m_s">
				<view class="fb_m_s_t">
					反馈类型<text>*</text>
				</view>
				<view class="fb_m_s_m">
					<view v-for="(item,index) in typeList" :key="index" @click="handleChangeType(item)" :class="type === item ? 'fb_m_s_m_s active' : 'fb_m_s_m_s'">
						{{item}}
					</view>
				</view>
			</view>
			<view class="fb_m_s">
				<view class="fb_m_s_t">
					反馈内容<text>*</text>
				</view>
				<view class="fb_m_s_m">
					<textarea v-model="content" :maxlength="300" placeholder="请详细描述下您的反馈建议" />
					<view class="text_number">{{content.length}}/300</view>
				</view>
			</view>
			<view class="fb_m_s">
				<view class="fb_m_s_t">
					上传图片<text style="color: #969696;">（最多支持4张）</text>
				</view>
				<view class="fb_m_s_m">
					<view v-for="(item,index) in uploadList" :key="index" class="upload">
						<text @click="delList(index)" class="iconfont close">&#xe791;</text>
						<image :src="$cdn + item" mode=""></image>
					</view>
					<view v-if="uploadList.length !== 4" @click="handleUpload()" class="upload">
						<text class="iconfont">+</text>
					</view>
				</view>
			</view>
			<view class="fb_m_s">
				<view class="fb_m_s_t">
					联系方式<text>*</text>
				</view>
				<view class="fb_m_s_m">
					<view class="fb_m_s_m_m">
						<input v-model="contactWay" placeholder-class="place" placeholder="请输入您的联系方式" type="number" value="" />
					</view>
				</view>
			</view>
		</view>
		<view class="fb_b">
				<view @click="feedBack()" class="fb_b_m">
				提    交
			</view>
		</view>
	</view>
</template>

<script>
import common from '../../../static/js/common'
	export default {
		data() {
			return {
				type: '功能异常',
				uploadList: [],
				typeList:['功能异常','使用体验','产品建议','客服投诉','其 他'],
				content:'',
				contactWay:''
			}
		},
		methods: {
			delList(index){
				this.uploadList.splice(index,1)
			},
			handleChangeType(type) {
				this.type = type
			},
			handleUpload() {
				this.chooseImage((file) => {
					this.uploadList.push(file)
				}, 4 - this.uploadList.length)
			},
			async feedBack(){
				if(!this.content){
					common.showToast('请填写反馈内容')
					return;
				}
				if(!this.contactWay){
					common.showToast('请填写联系方式')
					return;
				}
				let imgList = ''
				this.uploadList.forEach((element) => {
					imgList += ',' + element 
				})
				imgList = imgList.substring(1)
				const res = await this.$post('/feedback/feed',{
					contactWay:this.contactWay,
					content:this.content,
					type:this.type,
					img:imgList
				})
				common.showToast("感谢您的反馈，我们会努力做到更好")
				setTimeout(() => {
					this.back();
				},1000)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.fb {
		background: #F6F6F6;
		height: 90vh;
		width: 100%;

		.fb_b {
			position: fixed;
			bottom: 0;
			left: 0;
			right: 0;
			width: 100%;
			background: #FFFFFF;
			box-shadow: 0rpx 5rpx 8rpx 0rpx rgba(0, 0, 0, 0.1);
			padding: 10rpx 0;

			.fb_b_m {
				width: 691rpx;
				height: 81rpx;
				background: #FF6E2E;
				border: 1px solid #E1E1E1;
				border-radius: 40rpx;
				text-align: center;
				line-height: 80rpx;
				margin: 0 auto;
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
			}
		}

		.fb_m {
			background: #FFFFFF;
			padding: 0 30rpx;
			padding-top: 67rpx;
			padding-bottom: 50rpx;

			.fb_m_s {
				margin-bottom: 60rpx;

				.fb_m_s_t {
					font-size: 28rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					margin-bottom: 38rpx;

					text {
						font-size: 26rpx;
						color: #F90000;
					}
				}

				.fb_m_s_m {
					display: flex;
					align-items: center;
					flex-wrap: wrap;
					position: relative;

					textarea {
						background: #F6F6F6;
						border-radius: 20rpx;
						width: 100%;
						padding: 35rpx;
						font-size: 26rpx;
						height: 384rpx;
					}

					.fb_m_s_m_m {
						margin-bottom: 24rpx;
						width: 100%;
						height: 82rpx;
						border: 2px solid #E1E1E1;
						border-radius: 20rpx;

						input {
							width: 100%;
							height: 100%;
							padding: 0 20rpx;
						}
					}

					.text_number {
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						font-weight: 400;
						color: #969696;
						// line-height: 110rpx;
						position: absolute;
						right: 27rpx;
						bottom: 15rpx;
					}

					.fb_m_s_m_s {
						width: 171rpx;
						height: 61rpx;
						border: 1px solid #E1E1E1;
						border-radius: 30rpx;
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						font-weight: 400;
						color: #969696;
						line-height: 56rpx;
						text-align: center;
						margin-right: 30rpx;
						margin-bottom: 30rpx;
					}

					.active {
						background: #FF6E2E;
						color: #FFFFFF;
						border: 1px solid #FF6E2E;
					}

					.upload {
						width: 182rpx;
						height: 182rpx;
						border: 2px solid #E1E1E1;
						border-radius: 20rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						// overflow: hidden;
						margin-right: 20rpx;
						margin-bottom: 20rpx;
						position: relative;
						.iconfont {
							font-size: 62rpx;
							color: #E1E1E1;
						}
						image{
							width: 100%;
							height: 100%;
							border-radius: 20rpx;
						}
						.close{
							position: absolute;
							right: -10rpx;
							top: -10rpx;
							z-index: 999;
							font-size: 30rpx;
							color: #000;
						}
					}
				}
			}

		}
	}
</style>