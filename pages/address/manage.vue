<template>
	<view class="app">
		<view class="cell row b-b">
			<text class="tit">收货人</text>
			<input class="input" type="text" maxlength="10" v-model="data.name" placeholder="请输入收货人姓名" placeholder-class="placeholder" />
		</view>
		<view class="cell row b-b">
			<text class="tit">手机号</text>
			<input class="input" type="number" maxlength="11" v-model="data.mobile" placeholder="请输入收货人手机号码" placeholder-class="placeholder" />
		</view>
		<!-- <view class="cell row b-b" @click="chooseAddress">
			<text class="tit">地址</text>
			<text class="input clamp" :class="{placeholder: !data.address.address}">
				{{ data.address.address ? 
					data.address.address + ' ' + data.address.room :
					'请在地图选择收货地址' 
				}}
			</text>
			<text class="mix-icon icon-you"></text>
		</view> -->
		<view class="cell row b-b">
			<text class="tit">所在地区</text>
			<input class="input" type="text" @click="data.visible=true" disabled="" v-model="region" placeholder="请选择您的所在地区" placeholder-class="placeholder" />
			<view class='mix-icon icon-you'></view>
		</view>
		<view class="cell row b-b">
			<text class="tit">详细地址</text>
			<input class="input" type="text"  v-model="data.detailAddress" placeholder="如道路/门牌号/小区/楼栋号/单元等" placeholder-class="placeholder" />
		</view>
		<view class="cell row b-b">
			<text class="tit fill">设为默认地址</text>
			<switch :checked="data.is_default" color="#FF536F" @change="onSwitchChange" />
		</view>
		<w-picker :visible.sync="data.visible" mode="region" :value="defaultRegion" default-type="value" :hide-area="false"
			@confirm="regionPicker($event)" ref="region"></w-picker>
		<mix-button ref="confirmBtn" text="提交" marginTop="60rpx" @onConfirm="submit"></mix-button>
	</view>
</template>

<script>
	import {checkStr} from '@/static/js/util';
	export default {
		data() {
			return {
				data: {
					is_default: true,
					visible:false,
					detailAddress:''
				},
				defaultRegion: [], //省市区默认选择
				visible: false, //省市区选择展示状态
				regionList: [], //省市区选择列表
				region:''
			}
		},
		onLoad(options) {
			if(options.data){
				let param = JSON.parse(options.data);
				this.data = {
					id: param.id,
					is_default: param.isDefault,
					visible:false,
					mobile: param.phone,
					name: param.name,
					provinceName : param.province,
					cityName : param.city,
					townName : param.district,
					detailAddress: param.detailAddress,
				}
				this.region = `${param.province} ${param.city} ${param.district}`
			}
		},
		methods: {
			//打开picker
			openPicker() {
				this.data.visible = true;
			},
			async submit(){
				const data = this.data;
				if(!data.name){
					this.$util.msg('请输入收货人姓名');
					this.$refs.confirmBtn.stop();
					return;
				}
				if(!checkStr(data.mobile, 'mobile')){
					this.$util.msg('请输入正确的手机号码');
					this.$refs.confirmBtn.stop();
					return;
				}
				if(!this.region){
					this.$util.msg('请选择收货地址');
					this.$refs.confirmBtn.stop();
					return;
				}
				console.log(data);
				let param = {
					name: data.name,
					phone: data.mobile,
					detailAddress: data.detailAddress,
					isDefault: data.is_default,
					province: data.provinceName,
					city: data.cityName,
					district: data.townName
				}
				if(data.id) param['id'] = data.id;
				const res = await this.$post('/address/saveOrUpdate', param);
				this.$util.prePage().loadData();
				uni.navigateBack();
			},
			//选择地址
			chooseAddress(){
				let url = '/pages/chooseAddress/index';
				if(this.data.address.title){
					url += `?data=${JSON.stringify(this.data.address)}`; 
				}
				this.navTo(url);
			},
			//选择地址回调
			setAddress(e){
				this.data.address = e;
			},
			onSwitchChange(e){
				this.data.is_default = e.detail.value;
			},
			regionPicker(event) {
				this.region = event.result
				this.data.provinceName = event.result.split(' ')[0]
				this.data.cityName = event.result.split(' ')[1]
				this.data.townName = event.result.split(' ')[2]
			},
		}
	}
</script>

<style scoped lang="scss">
	.app{
		padding: 10rpx 44rpx 0;
	}
	.cell{
		height: 106rpx;
		
		.tit{
			min-width: 180rpx;
			font-size: 30rpx;
			color: #333;
		}
		.input{
			flex: 1;
			font-size: 30rpx;
			color: #333;
		}
		.icon-you{
			flex-shrink: 0;
			margin-right: 8rpx;
			margin-left: 40rpx;
			font-size: 24rpx;
			color: #aaa;
		}
		switch{
			transform: scale(0.8) translateX(10rpx);
			transform-origin: center right;
		}
	}
</style>
