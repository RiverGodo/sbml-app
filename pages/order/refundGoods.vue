<template>
	<view class="app">
		<view v-if="data.slaves.length > 0" class="goods-sec">
			<view class='goods_title'>
				<text class='important_txt'>* </text>
				<text>请将以下商品寄回。</text>
			</view>
			<product-list :data="data" :showRefundStatus="false"></product-list>
			<view class='goods_title'>
				<text class='important_txt'>* </text>
				<text>退货地址如下。请尽快寄出，并提交相关物流信息。</text>
			</view>
			<view class="addr-sec">
				<text class="mix-icon icon-dizhi"></text>
				<view class="con column">
					<text class="addr">{{ data.address }}</text>
					<text class="name">{{ data.addressName }} {{ data.addressPhone }}</text>
				</view>
			</view>
		</view>
		<view class="goods-sec">
			<view class="input-wrap row b-b">
				<text class="tit">物流公司</text>
				<input class="input" type="text" v-model="company" placeholder="如:顺丰快递" placeholder-class="placeholder" />
			</view>
			<view class="input-wrap row b-b">
				<text class="tit">物流单号</text>
				<input class="input" type="text" v-model="orderNum" placeholder="如:SF123123123" placeholder-class="placeholder" />
			</view>
		</view>
		
		
		<mix-button ref="confirmBtn" text="提交" marginTop="80rpx" @onConfirm="refund"></mix-button>
	</view>
</template>

<script>
	import {checkStr} from '@/static/js/util'
	import productList from './components/product-arr'
	export default {
		components: {
			productList
		},
		data() {
			return {
				company: '',
				orderNum: '',
				data: {slaves:[]}
			}
		},
		async onLoad(options) {
			let {id} = options;
			this.id = id;
			const res = await this.$get('/order-slave/getByRefundGoods', {id});
			this.data = res.data;
		},
		methods: {
			//申请退款提交
			async refund(){ 
				const {id, company, orderNum} = this;
				if(!this.company){
					this.$util.msg('请填写退货的物流公司');
					this.$refs.confirmBtn.stop();
					return;
				}
				if(!this.orderNum){
					this.$util.msg('请填写退货的物流单号');
					this.$refs.confirmBtn.stop();
					return;
				}
				const res = await this.$post('/order-slave/refundGoods', {id, company, orderNum})
				this.$util.prePage().loadData();
				this.$util.msg("提交成功，请耐心等待商家退款！")
				setTimeout(()=>{
					uni.navigateBack();
				}, 1000)
			}
		}
	}
</script>

<style scoped lang="scss">
	page{
		background-color: #f7f7f7;
	}
	.title{
		margin: 20rpx 20rpx 10rpx 20rpx;
		font-size: 20rpx;
		color: #999;
	}
	.addr-sec{
		display: flex;
		padding: 20rpx;
		margin-bottom: 16rpx;
		background-color: #fff;
		border-radius: 10rpx;
		position: relative;
		overflow: hidden;
		
		&.wl{
			align-items: center;
			
			.con{
				align-items: 'center';
				justify-content: 'center';
				display: 'flex';
				padding-right: 0;
				padding-left: 30rpx;
			}
			.icon-wuliuyunshu{
				font-size: 40rpx;
				color: #1d96ff;
			}
			.context{
				font-size: 26rpx;
				color: #1d96ff;
				line-height: 1.4;
				word-break: break-all;
			}
			.time{
				font-size: 24rpx;
				color: #999;
			}
			.icon-you{
				margin-left: 10rpx;
				font-size: 26rpx;
				color: #999;
			}
		}
		.icon-dizhi{
			transform: translateY(6rpx);
			width: 52rpx;
			font-size: 36rpx;
			color: $base-color;
		}
		.con{
			flex: 1;
			padding: 0 80rpx 0rpx 0;
		}
		.addr{
			margin-bottom: 16rpx;
			font-size: 30rpx;
			color: #333;
			line-height: 1.4;
		}
		.name{
			font-size: 28rpx;
			color: #999;
		}
	}
	.goods-sec{
		background-color: #fff;
		margin: 0 20rpx;
		border-radius: 20rpx;
		.goods_title{
			padding: 20rpx 24rpx 20rpx 24rpx;
			font-size: 26rpx;
			color: #000;
		}
		.important_txt {
			color: $base-color;
			padding-right: 10rpx;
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
