<template>
	<view class="app">
		<view v-if="data.slaves.length > 0" class="goods-sec">
			<view class='goods_title'>
				<text>退款商品</text>
			</view>
			<product-list :data="data" :showRefundStatus='false'></product-list>
		</view>
		<view class="goods-sec">
			<view class="input-wrap row b-b">
				<text class="tit">退款类型</text>
				<input class="input" type="text" @click="openRefundType" disabled="" v-model="typeStr" placeholder="请选择" placeholder-class="placeholder" />
				<view class='iconfont'>&#xe600;</view>
			</view>
			<view class="input-wrap row b-b">
				<text class="tit">退款原因</text>
				<input class="input" type="text" @click="openRefundReason" disabled="" v-model="refundReason" placeholder="请选择" placeholder-class="placeholder" />
				<view class='iconfont'>&#xe600;</view>
			</view>
		</view>
		
		<mix-button ref="confirmBtn" text="提交" marginTop="80rpx" @onConfirm="refund"></mix-button>
		<mix-action-sheet ref="mixActionSheet" @onConfirm="fill"></mix-action-sheet>
	</view>
</template>

<script>
	import productList from './components/product-arr'
	export default {
		components: {
			productList
		},
		data() {
			return {
				typeStr: '',
				type: 0,
				refundReason: '',
				data: {slaves:[]}
			}
		},
		async onLoad(options) {
			let {id} = options;
			this.id = id;
			const res = await this.$get('/order-slave/get', {id});
			this.data = {
				slaves: [res.data]
			}
		},
		methods: {
			openRefundType() {
				this.openType = 1;
				this.$refs.mixActionSheet.open({
					title: '请选择退款类型',
					list: [{text:'仅退款', type: 1}, {text:'退货退款', type:2}]
				})
			},
			openRefundReason() {
				this.openType = 2;
				this.$refs.mixActionSheet.open({
					title: '请选择退款原因',
					list: [{text:'7天无理由退款'}, {text:'型号拍错'}, {text:'买多了'}, {text: '不想要了'}, {text: '数量选择错误'}, {text:'其他'}]
				})
			},
			fill(item){
				if(this.openType == 1){
					//选择退款类型
					this.typeStr = item.text;
					this.type = item.type;
				}else{
					//选择退款原因
					this.refundReason = item.text;
				}
			},
			//申请退款提交
			async refund(){ 
				const {id, type, refundReason} = this;
				if(this.type == 0){
					this.$util.msg('请选择退款类型');
					this.$refs.confirmBtn.stop();
					return;
				}
				if(!this.refundReason){
					this.$util.msg('请选择退款原因');
					this.$refs.confirmBtn.stop();
					return;
				}
				const res = await this.$post('/order-slave/refund', {id, type, refundReason})
				this.$util.prePage().loadData();
				if(this.type === 1){
					uni.navigateBack();
				}else{
					uni.redirectTo({
						url: '/pages/order/refundGoods?id=' + this.id
					})
				}
			},
		}
	}
</script>

<style scoped lang="scss">
	page{
		background-color: #f7f7f7;
	}
	.goods-sec{
		background-color: #fff;
		margin: 0 20rpx;
		border-radius: 20rpx;
		.goods_title{
			padding: 20rpx 24rpx 0rpx 24rpx;
			font-weight: bold;
			color: #333;
			font-size: 30rpx;
		}
	}
	.app{
		padding-top: 30rpx;
	}
	.page-tip{
		padding: 6rpx 50rpx 6rpx 40rpx;
		font-size: 28rpx;
		color: #999;
		
		text{
			line-height: 1.5;
		}
	}
	.input-wrap{
		height: 100rpx;
		margin: 20rpx 50rpx 0;
		.tit{
			min-width: 130rpx;
			font-size: 28rpx;
			color: #333;
		}
		&.pwd-wrap{
			position: relative;
			z-index: 100;
		}
		.input{
			flex: 1;
			font-size: 26rpx;
			color: #333;
			text-align: right;
		}
		.iconfont{
			font-size: 25rpx;
			color: #999;
		}
		.icon-eye{
			width: auto;
			padding: 20rpx;
			font-size: 36rpx;
			color: #999;
			transform: translateX(14rpx);
		}
	}
	.exp-list{
		display: flex;
		flex-wrap: wrap;
		padding-left: 40rpx;
		
		.p-item{
			width: 180rpx;
			height: 72rpx;
			border-radius: 14rpx;
			margin-bottom: 20rpx;
			margin-right: 24rpx;
			background-color: #efefef;
			font-size: 28rpx;
			color: #999;
			border: 1rpx solid #d7d7d7;
			
			&.active{
				background:linear-gradient(131deg, #ff7e94, #fb4361);
				color: #fff;
				border: 0;
			}
		}
	}
</style>
