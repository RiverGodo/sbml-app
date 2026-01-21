<template>
	<view class="ai">
		<view v-for="(item,index) in syas" :key="index" class="ai_s">
			<view class="time">
				{{formatDate(item.time)}}
			</view>
			<view v-if="item.isay" class="ai_s_r w_flex_start">
				<view class="ai_s_r_r">
					<text :selectable="true">{{item.isay}}</text>
				</view>
				<image :src="avatarUrl"></image>
			</view>
			<view class="ai_s_l w_flex_start">
				<image :src="aiUrl"></image>
				<view class="ai_s_r_r">
					<text :selectable="true">{{item.robot}}</text>
				</view>
			</view>
		</view>
		<!-- <live2d @live2dItemClick="live2dItemClick" @live2dItemEnter="live2dItemEnter" ref="live2d" :className="className"></live2d> -->
		<view class="ai_b">
			<view class="ai_b_m w_flex_center">
				<input v-model="moduleText" confirm-type="send" @confirm="handleSend()" type="text" class="text"
					placeholder="请输入内容" name="says" />
				<button @click="handleSend()" :disabled="disabled" type="default" class="ai_b_m_b">发送</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				className: ['fa fa-lg fa-times', 'fa fa-lg fa-info-circle'],
				syas: [{
					robot: '您好，我是您的AI老师，有什么问题尽管问我！',
					isay: '你好！',
					time: ''
				}],
				disabled: false,
				aiUrl: this.$cdn + '/static/userInfo.png',
				avatarUrl: this.$cdn + '/static/default_avatar.png',
				moduleText: ''
			};
		},
		created() {
			this.syas[0].time = new Date()
		},
		mounted() {
			// this.$refs.live2d.loadRandModel();
		},
		methods: {
			formatDate(date) {
				if(date){
					let month = date.getMonth() + 1
					let day = date.getDate()
					let hour = date.getHours()
					let minute = date.getMinutes()
					
					month = month > 9 ? month : '0' + month
					day = day > 9 ? day : '0' + day
					hour = hour > 9 ? hour : '0' + hour
					minute = minute > 9 ? minute : '0' + minute
					
					return `${month}月${day}日 ${hour}:${minute}`
				}else{
					return ''
				}
			},
			handleSend() {
				if (this.disabled === false) {
					if (this.moduleText) {
						this.$util.debounce(() => {
							this.loadDataList()
						})
					} else {
						this.$util.msg("请输入问题");
					}
				}
			},
			async loadDataList() {
				this.disabled = true
				const params = {
					model: 'gpt-3.5-turbo',
					messages: [{
						role: 'user',
						content: JSON.parse(JSON.stringify(this.moduleText))
					}],
				}
				this.syas.push({
					isay: this.moduleText,
					robot: "正在思考。。。",
					time: new Date()
				})
				this.moduleText = ''
				// #ifdef APP-PLUS
				let url = 'https://openai.api2d.net/v1/chat/completions'
				// #endif
				// #ifndef APP-PLUS
				let url = '/v1/chat/completions'
				// #endif
				uni.request({
					url: url,
					method: 'POST',
					data: params,
					header: {
						'content-type': 'application/json',
						"Authorization": "Bearer fk187255-PeKYz8VYBqvnGbxuI3iGdAYMn6VQ4gY5"
					},
					success: (res) => {
						this.syas.push({
							robot: res.data.choices[0].message.content,
							isay: ''
						})
						this.disabled = false
					},
					fail: (error, d) => {
						this.disabled = false
						console.log(error, d);
						this.$util.msg("网络开小差了");
					}
				})
			}
		}
	};
</script>
<style scoped lang="scss">
	.ai {
		padding-top: 65rpx;
		padding-bottom: 120rpx;
	}

	.ai_s {
		margin: 0 30rpx;

		.time {
			text-align: center;
			font-size: 22rpx;
			font-family: Arial;
			font-weight: bold;
			color: #969696;
			margin-bottom: 23rpx;
		}

		image {
			width: 70rpx;
			height: 70rpx;
			border-radius: 16rpx;
		}

		.ai_s_r {
			margin-bottom: 50rpx;

			.ai_s_r_r {
				max-width: 491rpx;
				margin-left: auto;
				background: #FF6E2E;
				border-radius: 30rpx 0rpx 30rpx 30rpx;
				padding: 23rpx 0;
				padding-left: 44rpx;
				padding-right: 33rpx;
				margin-right: 30rpx;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #FFFFFF;
				line-height: 48rpx;
			}
		}

		.ai_s_l {
			margin-bottom: 50rpx;

			.ai_s_r_r {
				max-width: 491rpx;
				// margin-left: auto;
				background: #FFFFFF;
				border-radius: 30rpx 0rpx 30rpx 30rpx;
				padding: 23rpx 0;
				padding-left: 44rpx;
				padding-right: 33rpx;
				margin-left: 30rpx;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #000000;
				line-height: 48rpx;
			}
		}
	}

	.ai {
		background: #F6F6F6;
		min-height: 100vh;

		.ai_b {
			position: fixed;
			bottom: 100rpx;
			//#ifdef APP
			bottom: 0;
			//#endif
			z-index: 999;
			background: #FFFFFF;
			width: 100%;
			left: 0;
			right: 0;
			padding: 15rpx 30rpx;

			.ai_b_m {
				justify-content: space-between;
				height: 70rpx;
				background: #F3F4F6;
				border-radius: 35rpx;

				input {
					margin: 0 36rpx;
					width: 128rpx;
					height: 25rpx;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					width: 100%;
				}

				.ai_b_m_b {
					width: 129rpx;
					height: 60rpx;
					background: #FF6E2E;
					border-radius: 30rpx;
					min-width: 129rpx;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #FFFFFF;
					text-align: center;
					line-height: 60rpx;
					margin-right: 5rpx;
				}
			}
		}
	}
</style>