<template>
	<view class="app">
		<view class="nav-wrap">
			<mix-nav-bar :navs="navs" :counts="navCounts" :current="navCurrent" @onChange="onNavBarChange"></mix-nav-bar>
		</view>
		
		<mescroll-uni
			ref="mescrollRef" 
			@init="mescrollInit" 
			:top="84" 
			@down="downCallback" 
			:up="upOption" 
			@up="loadData" 
		>
			<view class="item column" v-for="(item, index) in list" :key="index" @click="navTo('detail?id='+item.id)">
				<view class="i-header row b-b">
					<view class="seller-wrapper">
						<view class="image-wrapper " >
							<image :src="cdn + item.sellerLogo" mode="aspectFill"   ></image>
						</view>
						<text class="time fill">{{ item.sellerName }}</text>
						<!-- <text class="mix-icon icon-you"></text> -->
					</view>
					<text class="state" :class="{gray:item.status===4}">{{ item.statusText }}</text>
				</view>
				<!-- 单商品 -->
				<view v-if="item.slaves.length === 1" class="goods-wrap row">
					<view class="image-wrapper " >
						<image :src="cdn + item.slaves[0].productImg" mode="aspectFill"   ></image>
					</view>
					<view class="right column">
						<text class="title clamp">{{ item.slaves[0].productName }}</text>
						<text class="attr">{{ item.slaves[0].productSpec }}</text>
						<view class="r-b">
							<text class="price">￥{{ item.slaves[0].price }}</text>
							<text class="number">x{{ item.slaves[0].number }}</text>
						</view>
					</view>
				</view>
				<!-- 多商品 -->
				<scroll-view v-else class="scroll-view" scroll-x>
					<view class="goods-list">
						<view v-for="(gItem, gIndex) in item.slaves" :key="gIndex" class="image-wrapper " >
							<image :src="cdn + gItem.productImg" mode="aspectFill"   ></image>
						</view>
					</view>
				</scroll-view>
				<view class="price-wrap">
					<text>共{{ item.number }}件 实付:</text>
					<text class="price">￥{{ item.totalMoney }}</text>
				</view>
				<view class="btn-group row" @click.stop.prevent="stopPrevent">
					<view v-if="item.status===0" class="btn center round" @click="cancelOrder(item)">
						<text>取消订单</text>
					</view>
					<view v-if="item.status===0" class="btn center" @click="pay(item)">
						<text>立即支付</text>
					</view>
					<view v-if="item.status===2" class="btn center round" @click="navToExpress(item)">
						<text>查看物流</text>
					</view>
					<view v-if="item.status===2" class="btn center" @click="confirmReceipt(item)">
						<text>确认收货</text>
					</view>
					<view v-if="item.status===3" class="btn center" @click="rate(item)">
						<text>立即评价</text>
					</view>
				</view>
			</view>
		</mescroll-uni>
		
		<mix-modal ref="mixModal" title="订单提示" :text="modalText" @onConfirm="onModalConfirm"></mix-modal>
		<mix-action-sheet ref="mixActionSheet" @onConfirm="refund"></mix-action-sheet>
	</view>
</template>

<script>
import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
import OrderMixin from './mixin/order.js'

export default {
		components: {
		},
		mixins: [MescrollMixin, OrderMixin],
		data() {
			return {
				cdn: this.$cdn,
				curPage: 'orderList',
				navCounts: [], //订单数量
				navs: [{name: '全部'}, {name: '待付款'}, {name: '待发货'}, {name: '待收货'}, {name: '待评价'}],
				navCurrent: 0, //当前tab
				upOption: {
					page: {
						size: 10
					},
					noMoreSize: 1,
					textNoMore: "我也是有底线的~",
					empty: {
						icon: '/static/images/empty/default.png'
					},
				},
				modalText: '', //确认对话框内容
				list: [] //订单列表
			}
		},
		computed: {
			orderCount(){
				return this.$store.state.orderCount;
			}
		},
		watch: {
			orderCount(){
				this.navCounts = [0].concat(Object.values(this.orderCount));
			}
		},
		onLoad(options) {
			this.navCurrent = +options.current;
			this.navCounts = [0].concat(Object.values(this.orderCount));
		},
		onShow(){
				this.refreshList();
		},
		methods: {
			async loadData(e){
				let param = {
					currentPage: e.num,
					pageSize: e.size,
				}
				const status = this.getCurrentStatus();
				if(status.length > 0){
					param.status = status;
				}
				const res = await this.$get('/order/list', param, {}, () => {
					this.mescroll.endErr()
				});
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				this.total = totalSize;
				if (e.num === 1) this.list = [];
				this.list = this.list.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			},
			//刷新列表
			refreshList(){
				this.mescroll && this.mescroll.resetUpScroll(false)
				this.$store.dispatch('getOrderCount');
			},
			//tab切换
			onNavBarChange(current){
				if(this.navCurrent === current){
					return;
				}
				this.navCurrent = current;
				this.refreshList();
			},
			//获取当前tab对应订单状态
			getCurrentStatus(){
				if(this.navCurrent === 0){
					return [];
				}else{
					return [this.navCurrent - 1];
				}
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
		
	}
	.item{
		width: 710rpx;
		padding-bottom: 24rpx;
		margin-top: 20rpx;
		margin-left: 20rpx;
		background-color: #fff;
		border-radius: 12rpx;
	}
	.b-b:after{
		left: 4rpx;
		right: 4rpx;
		border-color: #e5e5e5;
	}
	.i-header{
		height: 80rpx;
		padding: 0 24rpx;
		margin-bottom: 24rpx;
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
		.seller-wrapper{
			display: flex;
			flex-direction: row;
			align-items: center;
			.mix-icon{
				color: #999;
				font-size: 20rpx;
				margin-left: 15rpx;
			}
			.image-wrapper{
				flex-shrink: 0;
				width: 40rpx;
				height: 40rpx;
				margin-right: 16rpx;
				overflow: hidden;
				image{
					width: 100%;
					height: 100%;
				}
			}
		}
		.time{
			font-size: 26rpx;
			color: #333;
		}
		.state{
			font-size: 30rpx;
			color: $base-color;
			
			&.gray{
				color: #999;
			}
		}
	}
	.scroll-view{
		width: 100%;
		height: 150rpx;
		
		.goods-list{
			display: flex;
			
			&::before, &::after{
				content: '';
				width: 20rpx;
				height: 130rpx;
				flex-shrink: 0;
			}
			&::after{
				width: 10rpx;
			}
			.image-wrapper{
				flex-shrink: 0;
				width: 130rpx;
				height: 130rpx;
				margin-right: 16rpx;
				border-radius: 4rpx;
				overflow: hidden;
			}
			image{
				width: 100%;
				height: 100%;
			}
		}
	}
	.goods-wrap{
		padding: 0 20rpx;
		
		.image-wrapper{
			width: 130rpx;
			height: 130rpx;
			border-radius: 4rpx;
			overflow: hidden;
			
			image{
				width: 100%;
				height: 100%;
			}
		}
		.right{
			flex: 1;
			padding-left: 20rpx;
			overflow: hidden;
		}
		.title{
			font-size: 28rpx;
			color: #333;
		}
		.attr{
			margin: 16rpx 0 20rpx;
			min-height: 30rpx;
			font-size: 24rpx;
			color: #999;
		}
		.r-b{
			display: flex;
			height: 30rpx;
		}
		.price{
			font-size: 28rpx;
			color: #333;
			font-weight: normal;
		}
		.number{
			margin-left: 16rpx;
			font-size: 26rpx;
			color: #999;
		}
	}
	.price-wrap{
		display: flex;
		justify-content: flex-end;
		padding: 16rpx 24rpx 30rpx;
		font-size: 26rpx;
		color: #333;
		
		.price{
			font-size: 30rpx;
			font-weight: 700;
		}
	}
	.btn-group{
		justify-content: flex-end;
		padding-right: 16rpx;
		
		.btn{
			width: 150rpx;
			height: 60rpx;
			margin-left: 20rpx;
			font-size: 24rpx;
			color: #fff;
			background-color: $base-color;
			border-radius: 100rpx;
		}
		.round{
			background-color: #fff;
			color: #333;
		}
	}
</style>
