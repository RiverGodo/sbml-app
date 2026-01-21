<template>
	<view class="app">
		<view class="main-wrap" :class="{show: init}">
			<view class="state-wrap column">
				<view class="row">
					<text class="state">{{ data.statusText }}</text>
				</view>
			</view>
			<!-- 物流信息 -->
			<view v-if="data.status == 2 || data.status == 3 || data.status == 5" class="addr-sec wl" @click="navToExpress(data)">
				<text class="mix-icon icon-wuliuyunshu"></text>
				<view class="con column">
					<text class="context">物流已发出，点击查看详细物流信息</text>
				</view>
				<text class="mix-icon icon-you"></text>
			</view>
			<!-- 地址 -->
			<view class="addr-sec">
				<text class="mix-icon icon-dizhi"></text>
				<view class="con column">
					<text class="addr">{{ data.address }}</text>
					<text class="name">{{ data.addressName }} {{ data.addressPhone }}</text>
				</view>
			</view>
			<!-- 商品 -->
			<view v-if="data.slaves.length > 0" class="goods-sec">
				<product-list :data="data"></product-list>
			</view>
			<!-- 价格信息 -->
			<view class="price-sec">
				<view class="cell row">
					<text class="tit fill">商品金额</text>
					<text>￥{{ data.totalMoney || 0 }}</text>
				</view>
				<view class="cell row">
					<text class="tit fill">配送费</text>
					<text>￥0</text>
				</view>
				<view class="total row b-t">
					<text class="price">￥{{ data.totalMoney || 0 }}</text>
				</view>
			</view>
			<view class="board">
				<view class="cell">
					<text class="tit">订单编号：</text>
					<text class="text">{{ data.orderNo || '' }}</text>
					<!-- #ifndef H5 -->
					<view class="copy-btn center round" @click="copy(data.orderNo)">
						<text>复制</text>
					</view>
					<!-- #endif -->
				</view>
				<view class="cell">
					<text class="tit">下单时间：</text>
					<text class="text">{{ data.createTime}}</text>
				</view>
				<view v-if="data.payTypeText" class="cell">
					<text class="tit">支付方式：</text>
					<text class="text">{{ data.payTypeText}}</text>
				</view>
				<view v-if="data.note" class="cell">
					<text class="tit">订单备注：</text>
					<text class="text">{{ data.note }}</text>
				</view>
			</view>
			
			<view class="bottom-fill-view"></view>
			<view class="page-bottom row">
				<view v-if="data.status===0" class="btn center round" @click="cancelOrder(data)">
					<text>取消订单</text>
				</view>
				<view v-if="data.status===0" class="btn center" @click="pay(data)">
					<text>立即支付</text>
				</view>
				<view v-if="data.status===2" class="btn center round" @click="navToExpress(data)">
					<text>查看物流</text>
				</view>
				<view v-if="data.status===2" class="btn center" @click="confirmReceipt(data)">
					<text>确认收货</text>
				</view>
				<view v-if="data.status===3" class="btn center" @click="rate(data)">
					<text>立即评价</text>
				</view>
			</view>
		</view>
		
		<mix-loading v-if="isLoading"></mix-loading>
		<mix-modal ref="mixModal" title="订单提示" :text="modalText" @onConfirm="onModalConfirm"></mix-modal>
	</view>
</template>

<script>
	import OrderMixin from './mixin/order.js'
	import productList from './components/product-arr'
	export default {
		components: {
			productList
		},
		mixins: [OrderMixin],
		data() {
			return {
				init: false,
				modalText: '', //确认对话框内容
				data: {
					slaves: []
				},
			}
		},
		onLoad(options){
			this.id = options.id;
			this.loadData();
		},
		methods: {
			async loadData(){
				const res = await this.$get('/order/get', {
					id: this.id
				})
				this.data = res.data;
				this.init = true;
			},
			copy(str){
				uni.setClipboardData({
					data: str
				})
			}
		}
	}
</script>

<style>
	page{
		background-color: #f7f7f7;
	}
</style>
<style scoped lang="scss">
	.app{
		padding-bottom: 24rpx;
	}
	.main-wrap{
		padding: 0 20rpx;
		opacity: 0;
		transition: .2s;
		
		&.show{
			opacity: 1;
		}
	}
	.state-wrap{
		padding: 30rpx 20rpx 30rpx;
		
		.state{
			font-size: 38rpx;
			color: #333;
			font-weight: 700;
		}
		.tip{
			margin-top: 20rpx;
			font-size: 26rpx;
			color: #666;
		}
		.icon-you{
			margin-left: 10rpx;
			font-size: 28rpx;
			color: #333;
		}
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
		border-radius: 10rpx 10rpx 0 0;
		overflow: hidden;
		
		/deep/ .list .title{
			font-size: 28rpx;
		}
	}
	.price-sec{
		padding-top: 14rpx;
		border-radius: 0 0 10rpx 10rpx;
		background-color: #fff;
		
		.cell{
			height: 68rpx;
			padding: 0 24rpx;
			font-size: 26rpx;
			color: #333;
		}
		.total{
			justify-content: flex-end;
			height: 80rpx;
			padding-right: 20rpx;
			margin-top: 16rpx;
			font-size: 32rpx;
			color: $base-color;
			font-weight: 700;
			
			.price:before{
				content: '实付款 ';
				position: relative;
				bottom: 2rpx;
				color: #333;
				font-size: 28rpx;
				font-weight: normal;
			}
		}
		.tag{
			padding: 6rpx 8rpx;
			margin-right: 8rpx;
			font-size: 20rpx;
			color: #fff;
			border-radius: 8rpx;
			background-color: orange;
			
			&.red{
				background-color: $base-color;
			}
		}
	}
	.board{
		padding: 10rpx 20rpx;
		margin-top: 16rpx;
		border-radius: 10rpx;
		background-color: #fff;
		
		.cell{
			display: flex;
			min-height: 62rpx;
			padding: 12rpx 0;
			
			.tit{
				font-size: 26rpx;
				color: #666;
				line-height: 36rpx;
			}
			.text{
				flex: 1;
				font-size: 26rpx;
				color: #333;
				line-height: 36rpx;
			}
		}
		.copy-btn{
			padding: 8rpx 12rpx;
			font-size: 22rpx;
			color: #333;
			
			&:after{
				border-radius: 10rpx;
				border-color: #bbb;
			}
		}
	}

	.page-bottom{
		position: fixed;
		left: 0;
		bottom: 0;
		z-index: 90;
		justify-content: flex-end;
		width: 100%;
		height: 100rpx;
		box-sizing: content-box;
		padding-bottom: constant(safe-area-inset-bottom);
		padding-bottom: env(safe-area-inset-bottom); 
		background-color: #fff;
		box-shadow: 0 0 10rpx rgba(0,0,0,.1);
		
		.btn{
			width: 168rpx;
			height: 68rpx;
			margin-right: 24rpx;
			font-size: 28rpx;
			color: #fff;
			background-color: $base-color;
			border-radius: 100rpx;
		}
		.round{
			background-color: #fff;
			color: #333;
		}
	}
	.bottom-fill-view{
		height: 100rpx;
		box-sizing: content-box;
		padding-bottom: constant(safe-area-inset-bottom);
		padding-bottom: env(safe-area-inset-bottom); 
	}
</style>
