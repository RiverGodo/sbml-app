<template>
	<view class="app">
		<view class="cell">
			<text class="tit fill">头像</text>
			<view class="avatar-wrap" @click="chooseImage">
				<image class="avatar" :src="tempAvatar || cdn + userInfo.headImg" mode="aspectFill"></image>
			</view>
		</view>
		<view class="cell b-b">
			<text class="tit fill">昵称</text>
			<input class="input" v-model="userInfo.nickName" type="text" maxlength="8" placeholder="请输入昵称" placeholder-class="placeholder">
		</view>
		<mix-loading  v-if="isLoading" />
		<mix-button ref="confirmBtn" text="保存资料" marginTop="80rpx" @onConfirm="confirm"></mix-button>
	</view>
</template>

<script>
	import config from "../../static/js/config";

	export default {
		data() {
			return {
				cdn: this.$cdn,
				userInfo: {},
				tempAvatar: '',
			}
		},
		computed: {
			curUserInfo(){
				return this.$store.state.userInfo
			}
		},
		onLoad() {
      console.log(this.userInfo);
			const {headImg, nickName} = this.curUserInfo;
      console.log(11, this.curUserInfo);
			this.userInfo = {headImg, nickName};
		},
		methods: {
			//提交修改
			async confirm(){
				const {userInfo, curUserInfo} = this;
        console.log(userInfo, curUserInfo);
				let isUpdate = false;
				for(let key in userInfo){
					if(userInfo[key] !== curUserInfo[key]){
						isUpdate = true;
						break;
					}
				}
				if(isUpdate === false){
					this.$util.msg('信息未修改');
					this.$refs.confirmBtn.stop();
					return;
				}
       if(this.$util.isEmpty(userInfo.headImg)){
					this.$util.msg('请上传头像');
					this.$refs.confirmBtn.stop();
					return;
				}
				if(this.$util.isEmpty(userInfo.nickName)){
					this.$util.msg('请输入您的昵称');
					this.$refs.confirmBtn.stop();
					return;
				}
				const res = await this.$post('/user/changeInfo', {img: userInfo.headImg, nickName: userInfo.nickName});
				this.$util.msg(res.msg);
				this.$store.dispatch('getUserInfo'); //刷新用户信息
				setTimeout(()=>{
					uni.navigateBack();
				}, 1000)
			},
			//选择头像
			chooseImage(){
				uni.chooseImage({
					count: 1,
					success: res=> {
						uni.navigateTo({
							url: `./cutImage/cut?src=${res.tempFilePaths[0]}` 
						});
					}
				});
			}, 
			//裁剪回调
			async setAvatar(filePath){
				this.tempAvatar = filePath;
				this.isLoading = true;
				uni.uploadFile({
					url: config.prefix + '/user/upload',
					header: {
						token: this.$store.state.token
					},
					filePath,
					name: 'file',
					success: (result) => {
						this.isLoading = false;
						uni.hideLoading();
						let data = JSON.parse(result.data);
						let code = data.code;
						if (code === 401) {
							this.$util.msg(data.msg);
							this.$store.commit('logout');
							this.navTo("/pages/auth/login")
							return;
						}
						if (code === 403) {
							this.$util.msg(data.msg);
							this.$store.commit('logout');
							uni.switchTab({
								url: '/pages/tabbarSbml/home'
							});
							return;
						}
						if (code !== 200) {
							this.$util.msg(data.msg);
							return;
						}
            console.log(data);
            this.userInfo.headImg = data.data;
						this.$util.msg("头像上传成功")
					},
					fail: () => {
						this.isLoading = false;
						this.isLoading = false;
						this.$util.msg("网络开小差了～");
					}
				});
			},
		}
	}
</script>

<style scoped lang="scss">
	.app{
		padding-top: 16rpx;
	}
	.cell{
		display: flex;
		align-items: center;
		min-height: 110rpx;
		padding: 0 40rpx;
		
		&:first-child{
			margin-bottom: 10rpx;
		}
		&:after{
			left: 40rpx;
			right: 40rpx;
			border-color: #d8d8d8;
		}
		.tit{
			font-size: 30rpx;
			color: #333;
		}
		.avatar-wrap{
			width: 120rpx;
			height: 120rpx;
			position: relative;
			border-radius: 100rpx;
			overflow: hidden;
			
			.avatar{
				width: 100%;
				height: 100%;
				border-radius: 100rpx;
			}
			.progress{
				position: absolute;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				width: 100rpx;
				height: 100rpx;
				box-shadow: rgba(0,0,0,.6) 0px 0px 0px 2005px;
				border-radius: 100rpx;
				transition: .5s;
				opacity: 0;
				
				&.no-transtion{
					transition: 0s;
				}
				&.show{
					opacity: 1;
				}
			}
		}
		.input{
			flex: 1;
			text-align: right;
			font-size: 28rpx;
			color: #333;
		}
		switch{
			margin: 0;
			transform: scale(0.8) translateX(10rpx);
			transform-origin: center right;
		}
		.tip{
			margin-left: 20rpx;
			font-size: 28rpx;
			color: #999;
		}
		.checkbox{
			padding: 12rpx 0 12rpx 40rpx;
			font-size: 28rpx;
			color: #333;
			
			.mix-icon{
				margin-right: 12rpx;
				font-size: 36rpx;
				color: #ccc;
			}
			.icon-xuanzhong{
				color: $base-color;
			}
		}
	}
</style>
