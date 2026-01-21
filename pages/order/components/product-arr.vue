<template>
	<view>
		<view class="list" :class="{show: showAll}">
			<view v-for="item in data.slaves" :key="item.id" class="item row b-b" @click="navTo('/pages/product/detail?id='+item.productId)">
				<image class="pic" :src="cdn + item.productImg" mode="aspectFill"></image>
				<view class="right column" >
					<text class="title clamp">{{ item.productName}}</text>
					<text class="sku">{{ item.productSpec }}</text>
					<view class="price-wrap row">
						<view>
							<text class="price">{{item.price}}</text>
							<text class="number">x {{ item.number }}</text>
						</view>
						<view v-if='showRefundStatus'>
							<view v-if="data.status && (data.status===1 || data.status === 2) && item.refundStatus == 0" class="btn center round" @click="navTo('/pages/order/refund?id=' + item.id)" @click.stop.prevent="stopPrevent">
								<text>退款</text>
							</view>
							<view v-if="item.refundStatus == 1" class="txt">
								<text class='orange'>退款中</text>
							</view>
							<view v-if="item.refundStatus == 2" class="btn center round" @click="navTo('/pages/order/refundGoods?id=' + item.id)" @click.stop.prevent="stopPrevent">
								<text>去退货</text>
							</view>
							<view v-if="item.refundStatus == 3" class="txt">
								<text class='green'>退款成功</text>
							</view>
							<view v-if="item.refundStatus == 4" class="txt">
								<text class='red'>退款关闭</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view v-if="data.slaves.length > 2" class="more-btn center" @click="showMore">
			<text>{{ showAll ? '收起' : '查看更多' }}</text>
			<text class="mix-icon icon-xia" :class="{active: showAll}"></text>
		</view>
		<mix-action-sheet ref="mixActionSheet" @onConfirm="refund"></mix-action-sheet>
	</view>
</template>

<script>
	import OrderMixin from '../mixin/order.js'
	export default {
		data() {
			return {
				cdn: this.$cdn,
				showAll: false
			}
		},
		mixins: [OrderMixin],
		props: {
			data: {
				type: Object,
				default(){
					return {slaves: []}
				}
			},
			showRefundStatus: {
				type: Boolean,
				default(){
					return true
				}
			}
		},
		methods: {
			showMore(){
				this.showAll = !this.showAll;
			}
		}
	}
</script>

<style scoped lang="scss">
	.more-btn{
		padding: 16rpx 0 12rpx;
		margin-top: -4rpx;
		font-size: 24rpx;
		color: #999;
		position: relative;
		z-index: 10;
		background-color: #fff;
		
		.icon-xia{
			margin-left: 4rpx;
			font-size: 28rpx;
		}
		.active{
			transform: scale(-1);
		}
	}
	
	.list{
		max-height: 380rpx;
		overflow: hidden;
		
		&.show{
			max-height: 9999rpx;
		}
	}
	.item{
		width: 100%;
		height: 190rpx;
		padding: 24rpx 24rpx 24rpx 24rpx;
		background-color: #fff;
		
		&:after{
			border-color: #e5e5e5;
		}
	}
	.pic{
		flex-shrink: 0;
		width: 140rpx;
		height: 140rpx;
		margin-right: 20rpx;
		border-radius: 6rpx;
	}
	.right{
		flex: 1;
		color: #333;
		overflow: hidden;
	}
	.title{
		margin-right: 24rpx;
		margin-top: 0rpx;
		font-size: 30rpx;
		line-height: 40rpx;
	}
	.sku{
		height: 40rpx;
		margin: 10rpx 0 20rpx;
		line-height: 40rpx;
		font-size: 24rpx;
		color: #888;
	}
	.price-wrap{
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}
	.price{
		margin-right: 16rpx;
		font-size: 28rpx;
		line-height: 1;
		
		&:before{
			content: "￥";
			font-size: 26rpx;
		}
	}
	.number{
		font-size: 20rpx;
		color: #666;
	}
	.btn{
		width: 110rpx;
		height: 50rpx;
		margin-left: 24rpx;
		font-size: 28rpx;
		color: #fff;
		background-color: $base-color;
		border-radius: 100rpx;
	}
	.txt{
		font-size: 28rpx;
	}
	.green{
		color: green;
	}
	.red{
		color: red;
	}
	.orange{
		color: orange;
	}
	.round{
		background-color: #fff;
		color: #333;
	}
</style>
