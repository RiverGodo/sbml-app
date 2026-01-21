<template>
	<view>
		<view class="list">
			<view v-for="item in list" :key="item.index" class="item b-b" @click="navTo('/pages/order/express?no='+item.shipNo)">
				<scroll-view class="scroll-view" scroll-x>
					<view class="goods-list">
						<view v-for="(gItem, gIndex) in item.slaves" :key="gIndex" class="image-wrapper " >
							<image :src="cdn + gItem.productImg" mode="aspectFill"   ></image>
						</view>
					</view>
				</scroll-view>
				<view class="price-wrap">
					<text class="price">共{{item.number}}件商品</text>
					<text class="price">{{item.shipCompany}}: {{ item.shipNo }}</text>
				</view>
			</view>
			<mescrollEmpty v-show="list.length === 0" class="app" :option="option" ></mescrollEmpty>
		</view>
	</view>
</template>

<script>
import mescrollEmpty from "@/uni_modules/mescroll-uni/components/mescroll-empty/mescroll-empty";

	export default {
		components: {mescrollEmpty},
		data() {
			return {
				cdn: this.$cdn,
				list: [],
				option: {
					icon: "/static/images/empty/default.png",
					tip: "暂无物流信息",
				},
			}
		},
		async onLoad(options) {
			const {id} = options;
			const res = await this.$get('/order/getExpressList', {id})
			this.list = res.data;
		}
	}
</script>

<style scoped lang="scss">
	page{
		background-color: #f7f7f7;
	}
	.item{
		padding-top: 20rpx;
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
		
		.time{
			font-size: 26rpx;
			color: #999;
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
			font-size: 22rpx;
			color: #999;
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
		justify-content: space-between;
		padding: 16rpx 24rpx 0rpx;
		font-size: 26rpx;
		color: #333;
		.price{
			font-size: 2rpx;
			color: #999;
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
