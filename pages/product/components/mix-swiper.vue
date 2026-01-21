<template>
	<view class="mix-product-detail-swiper">
		<swiper
			class="swiper" 
			circular 
			autoplay 
			interval="80000"
			@change="onSwiperChange"
		>
			<swiper-item class="item" v-for="(item, index) in list" :key="index" >
				<view class="image-wrapper " >
					<image
						:src="cdn + item"
						mode="aspectFill"

						@click="previewImage(index)"
					></image>
				</view>
			</swiper-item>
		</swiper>
		<view class="dots row center">
			<view class="dot" :class="{current: current === index}" v-for="(item, index) in list" :key="index"></view>
		</view>
	</view>
</template>

<script>
	/**
	 * 商品详情页 顶部轮播图
	 */
	export default {
		name: 'MixProductDetailSwiper',
		data() {
			return {
				cdn: this.$cdn,
				current: 0,
			};
		},
		props: {
			list: {
				type: Array,
				default(){
					return []
				}
			}
		},
		methods: {
			onSwiperChange(e){
				this.current = e.detail.current;
			},
			previewImage(current){
				let lists = []
				this.list.map((element) => {
					lists.push(this.$cdn + element)
				})
				uni.previewImage({
					current,
					urls: lists
				})
			},
		}
	}
</script>

<style scoped lang="scss">
	.mix-product-detail-swiper{
		position: relative;
	}
	.swiper{
		width: 750rpx;
		height: 750rpx;
	}
	.image-wrapper{
		flex-shrink: 0;
		width: 750rpx;
		height: 750rpx;
		margin-right: 20rpx;
		overflow: hidden;
		
		image{
			width: 100%;
			height: 100%;
		}
	}
	.dots{
		position: absolute;
		left: 0;
		bottom: 12rpx;
		width: 100%;
	}
	.dot{
		width: 32rpx;
		height: 8rpx;
		margin: 0 6rpx;
		background-color: #fff;
		border-radius: 10px;
		
		&.current{
			background-color: $base-color;
		}
	}
</style>
