<template>
	<view class="app column">
		<view class="main-wrap">
			<view class="addr-sec" @click="navTo('/pages/address/list?choose=1&id='+ (data.address? data.address.id: ''))">
				<view v-if="!data.address" class="addr-empty row fill">
					<text class="mix-icon icon-dizhi"></text>
					<text>请选择收货地址</text>
				</view>
				<view v-else class="addr-wrap">
					<text class="mix-icon icon-dizhi"></text>
					<view class="con column">
						<text class="address">{{ data.address.province }} {{ data.address.city }} {{ data.address.district }} {{ data.address.detailAddress }}</text>
						<text class="name">{{ data.address.name }} {{ data.address.phone }}</text>
					</view>
				</view>
				<text class="mix-icon icon-you"></text>
				<image class="bg" src="/static/images/icon/images/addr-line.png"></image>
			</view>
			<!-- 商品列表 -->
			<view class="goods-sec">
				<product-list :list="data.products"></product-list>
			</view>
			<!-- 价格信息 -->
			<view class="price-sec">
				<view class="cell row">
					<text class="tit fill">商品金额</text>
					<text class="price">￥{{ payTotal | price(2) }}</text>
				</view>
				<view class="cell row">
					<text class="tit fill">配送费</text>
					<text class="price">￥0</text>
				</view>
				<view class="points b-t" v-if="pointsData.canUse">
					<view class="tip">
						<text>本单可用积分抵扣，最高可用积分：{{maxPoints}}个≈￥{{maxPoints * pointsData.pointsPrice}}</text>
					</view>
					<view class="input">
						<text>积分余额：{{pointsData.points}}，我要抵扣</text>
						<input type="number" v-model="costPoints"/>
						<text>个积分</text>
					</view>
				</view>
				<view class="total row b-t">
					<text class="price">￥{{ payTotal | price(2)}}</text>
				</view>
			</view>
			 <view class="remarks column">
				<text class="title">订单备注：</text>
				<textarea class="input" auto-height v-model="remarks" placeholder="选填，合理需求我们会尽量满足" placeholder-style="color: #999" />
			</view>
			<!-- 底部栏 -->
			<view class="bot-fill-view"></view>
			<view class="bottom row">
				<view class="fill">
					<text class="tip">实付款：</text>
					<text class="price fill">￥{{ payTotal - costPoints * pointsData.pointsPrice }}</text>
				</view>
				<view class="btn center" @click="createOrder">
					<text>提交订单</text>
				</view>
			</view>
		</view>
		<mix-loading v-if="isLoading" :mask="true"></mix-loading>
	</view>
</template>

<script>
	import productList from './components/product-list.vue'
	import couponSelect from './components/coupon-select.vue'
	export default {
		components: {
			productList,
			couponSelect
		},
		data() {
			return {
				remarks: '', //备注
				data: {
					products: [],
				},
				costPoints: 0,
				payTotal: 0, //支付价格
				pointsData: {
					canUse: false,
					pointsPrice: 0,
					points: 0
				}
			}
		},
		onLoad(options) {
			if(options.type === 'cart'){
				//购物车结算
				this.createType = 'cart';
				this.cartIds = options.ids;
			}else{
				this.createType = 'buyNow';
				this.buyData = JSON.parse(options.data);
			}
			this.loadData();
		},
		computed: {
			maxPoints(){
        if(this.pointsData.pointsPrice === 0){
          return 0;
        }
				let max = Math.floor(this.pointsCanSubMoney / this.pointsData.pointsPrice * 100000000) / 100000000; //健康宝价值8位小数
				if(max > this.pointsData.points){
					return this.pointsData.points;
				}
				return max;
			}
		},
		methods: {
			async loadPointsData(){
				const res = await this.$get('/order/getOrderPointsMsg')
				this.pointsData = res.data;
			},
			async loadData(){
				const operation = this.createType === 'cart' ? 'getCartConfirmData': 'getBuyNowConfirmData';
				const sendData = this.createType === 'cart' ? {
					ids: this.cartIds
				} : this.buyData;
				const res = await this.$get('/order/' + operation, sendData)
				this.data = res.data;
				this.payTotal = res.data.payTotal;
				this.pointsCanSubMoney = res.data.pointsCanSubMoney;
        await this.loadPointsData();
			},
			//创建订单
			createOrder(){
				this.$util.throttle(async ()=>{
					if(!this.data.address){
						this.$util.msg('请选择收货地址');
						return;
					}
					const data = this.getCreateData();
					const operation = this.createType === 'cart' ? 'addByCart': 'addBuyNow';
					const res = await this.$post('/order/' + operation, data);
					if(this.createType === 'cart'){
						this.$store.dispatch('getCartCount');//刷新购物车数量个
					}
					uni.redirectTo({
						url: '/pages/wallet/pay?sourcePage=createOrder&ids=' + JSON.stringify(res.data)
					})
				})
			},
			//获取创建订单参数
			getCreateData(){
				const data = {
					note: this.remarks,
					addressId: this.data.address.id,
				}
				//购物车结算
				if(this.createType === 'cart'){
					data.ids = this.cartIds.split(',');
				}else{
					data.productId = this.buyData.productId;
					data.number = this.buyData.number;
					if(this.buyData.skuId){
						data.skuId = this.buyData.skuId;
					}
				}
				data.points = this.costPoints;
				return data;
			},
			//设置收货地址
			setAddress(address){
				this.data.address = address;
			},
		}
	}
</script>

<style>
	page{
		background-color: #f7f7f7;
	}
</style>
<style scoped lang="scss">
.points{
	padding: 30rpx 30rpx 20rpx 30rpx;
	background: #fff;
	display: flex;
	flex-direction: column;
	width: 100%;
	justify-content: space-between;
	font-size: 26rpx;
	.tip{
		display: flex;
		flex-direction: column;
		color: green;
	}
	.input{
		margin-top: 20rpx;
		display: flex;
		align-items: center;
		input{
			border-bottom: 1px solid #ccc;
			height: 60rpx;
			line-height: 60rpx;
			padding: 0 10rpx;
			margin: 0 10rpx;
			width: 150rpx;
			font-size: 24rpx;
		}
		text{

		}
	}
}
	.b-b:after{
		left: 4rpx;
		right: 4rpx;
		border-color: #ececec;
	}
	.app{
		padding: 16rpx 24rpx 20rpx;
	}

	.addr-sec{
		display: flex;
		padding: 20rpx;
		background-color: #fff;
		border-radius: 10rpx;
		position: relative;
		overflow: hidden;
		
		.addr-empty{
			margin: 16rpx 0 24rpx;
			font-size: 30rpx;
			color: #666;
			
			.icon-dizhi{
				transform: translateY(0rpx);
				margin-right: 16rpx;
			}
		}
		.addr-wrap{
			display: flex;
			flex: 1;
		}
		.icon-dizhi{
			transform: translateY(6rpx);
			font-size: 32rpx;
			color: $base-color;
		}
		.icon-you{
			flex-shrink: 0;
			transform: translateY(50%);
			position: relative;
			top: -14rpx;
			font-size: 26rpx;
			color: #999;
		}
		.con{
			flex: 1;
			padding: 0 80rpx 10rpx 20rpx;;
		}
		.address{
			margin-bottom: 16rpx;
			font-size: 30rpx;
			color: #333;
			line-height: 1.4;
			font-weight: 700;
		}
		.name{
			font-size: 28rpx;
			color: #999;
		}
		.bg{
			position: absolute;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 4rpx;
		}
	}
	.goods-sec{
		margin-top: 16rpx;
		background-color: #fff;
		border-radius: 10rpx 10rpx 0 0;
		overflow: hidden;
	}
	.price-sec{
		border-radius: 0 0 10rpx 10rpx;
		background-color: #fff;
		
		.cell{
			height: 68rpx;
			padding: 0rpx 24rpx;
			font-size: 26rpx;
			color: #333;
		}
		.price{
			font-weight: 700;
			
			&.red{
				color: $base-color;
			}
			&.disabled{
				color: #999;
				font-weight: normal;
			}
		}
		.total{
			justify-content: flex-end;
			height: 80rpx;
			padding-right: 20rpx;
			font-size: 30rpx;
			color: #333;
			
			.price:before{
				content: '小计：';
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
		.icon-you{
			margin-left: 8rpx;
			font-size: 20rpx;
			color: #999;
		}
	}
	.remarks{
		padding: 24rpx 24rpx;
		margin-top: 16rpx;
		border-radius: 12rpx;
		background-color: #fff;
		
		.title{
			margin-bottom: 24rpx;
			font-size: 30rpx;
			color: #333;
			font-weight: 700;
		}
		.input{
			flex: 1;
			min-height: 140rpx;
			font-size: 28rpx;
			color: #333;
		}
	}
	.bot-fill-view{
		width: 100%;
		height: 100rpx;
		box-sizing: content-box;
		padding-bottom: constant(safe-area-inset-bottom);
		padding-bottom: env(safe-area-inset-bottom); 
	}
	.bottom{
		position: fixed;
		left: 0;
		bottom: 0;
		z-index: 90;
		width: 100%;
		height: 100rpx;
		background-color: #fff;
		box-shadow: 0 -2rpx 10rpx 0 rgba(0,0,0,.06);
		box-sizing: content-box;
		padding-bottom: constant(safe-area-inset-bottom);
		padding-bottom: env(safe-area-inset-bottom); 
		
		.tip{
			margin-left: 24rpx;
			font-size: 28rpx;
			color: #999;
		}
		.price{
			margin-right: 30rpx;
			font-size: 36rpx;
			color: $base-color;
			font-weight: 700;
			text-align: right;
		}
		.btn{
			min-width: 180rpx;
			height: 70rpx;
			padding: 0 26rpx;
			margin-right: 20rpx;
			border-radius: 100rpx;
			background-color: $base-color;
			font-size: 30rpx;
			color: #fff;
		}
	}
</style>
