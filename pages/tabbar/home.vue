<template>
	<view class="app">
		<!-- 头部轮播图 -->
		<head-nav :isBackShow="true"></head-nav>
		<mescroll-uni height="100%" ref="mescrollRef" @init="mescrollInit" @down="downCallback" :up="upOption" @up="loadDataList">
			<!-- <common-wx-header name="商城" /> -->
			
			<!-- 顶部栏 -->
			<page-header :showFillView="true"></page-header>
			<banner :list="carousel"></banner>
			<!-- 分类 -->
			<view class="cate-section">
				<view class="item" v-for="item in navList" :key="item.id" @click="navTo(item.link)">
					<image class="icon" :src="cdn + item.image"></image>
					<text>{{ item.name }}</text>
				</view>
			</view>
			<!-- 中部广告位 -->
			<view class="mid-ad" v-if="midAdvert.image" @click="navTo(midAdvert.link)">
				<image :src="cdn + midAdvert.image" mode="scaleToFill"></image>
			</view>
			<float-ai ref="floatAi"></float-ai>
			<!-- 热门推荐 -->
			<view class="hot-wrap">
				<view class="floor-header row" @click="navTo('/pages/product/list?isHot=1')">
					<image class="icon" src="/static/images/icon/hot.png"></image>
					<view class="column fill">
						<text class="tit">热门推荐</text>
						<text>Popular Recommendation</text>
					</view>
					<text class="mix-icon icon-you"></text>
				</view>
					<product-list ref="productList" :list="dataList"></product-list>
			</view>
		</mescroll-uni>
		<mix-tabbar ref="tabbars" index="0"></mix-tabbar>
	</view>
</template>
<script>
	import tabbarMixin from './mixin/tabbar' 
	import pageHeader from './components/page-header.vue'
	import floatAi from './components/float-ai.vue'
	import banner from './components/banner.vue'
	import productList from '@/pages/product/components/product-list.vue'
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	export default{
		components: {
			pageHeader,
			banner,
			productList,
			floatAi
		},
		mixins: [MescrollMixin, tabbarMixin],
		data() {
			return {
				cdn: this.$cdn,
				navList: [],//导航列表
				advertList: [],//广告列表
				dataList: [],//热门推荐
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
			}
		},
		computed: {
			midAdvert(){
				if(this.advertList.length === 0) return {};
				const res = this.advertList.filter(item=> item.advertType === 'middle');
				return res.length > 0 ? res[0]: {};
			},
			carousel(){
				return this.advertList.filter(item=> item.advertType === 'carousel');
			}
		},
		onLoad() {
			this.loadAdvert();
			this.loadNavList();
		},
		methods: {
			async loadDataList(e){
				const res = await this.$get('/product/getHotList', {
					currentPage: e.num,
					pageSize: e.size,
				}, {}, () => {
					this.mescroll.endErr()
				});
				let curPageData = res.data.records;
				let curPageLen = curPageData.length;
				let totalSize = res.data.total;
				this.total = totalSize;
				if (e.num === 1) this.dataList = [];
				this.dataList = this.dataList.concat(curPageData);
				this.mescroll.endBySize(curPageLen, totalSize);
			},
			async loadAdvert(){
				const res = await this.$get('/ad/getAdvertList', {}, {
					cache: 10*60
				});
				this.advertList = res.data;
			},
			async loadNavList(){
				const res = await this.$get('/ad/getNavList', {}, {
					cache: 60*60*0,
				});
				this.navList = res.data;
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
	/* 分类 */
	.cate-section {
		display: flex;
		align-items: center;
		flex-wrap:wrap;
		padding: 10rpx 16rpx; 
		background: #fff;
		
		.item {
			display: flex;
			flex-direction: column;
			align-items: center;
			width: 20%;
			padding: 20rpx 0;
			font-size: 24rpx;
			color: #333;
		}
		.icon {
			width: 84rpx;
			height: 84rpx;
			margin-bottom: 14rpx;
			border-radius: 50%;
		}
	}
	.mid-ad{
		width: 100%;
		height: 208rpx;
		padding: 0 20rpx 20rpx;
		background: #fff;
		
		image{
			width:100%;
			height: 100%; 
		}
	}
	.floor-header{
		padding: 6rpx 30rpx 8rpx 24rpx;
		font-size: 24rpx;
		color: #999;
		background-color: #fff;
		
		.icon{
			flex-shrink: 0;
			width: 80rpx;
			height: 80rpx;
			margin-right: 20rpx;
		}
		.tit-box{
			flex: 1;
			display: flex;
			flex-direction: column;
		}
		.tit{
			margin-bottom: 10rpx;
			font-size: 32rpx;
			color: #333;
			font-weight: 700;
		}
		.icon-you{
			font-size: 28rpx;
			color: #999;
		}
	}
	.hot-wrap{
		padding-top: 20rpx;
		background: linear-gradient(to bottom, #fff 10rpx, #f7f7f7);
		transition: opacity .2s;
		.floor-header{
			padding-bottom: 30rpx;
		}
		/deep/ .list-item{
			box-shadow: 4rpx 0 10rpx rgba(0,0,0,.06);
		}
	}
	/deep/ .mescroll-wxs-content{
		 padding-bottom: 120rpx;
	 }
</style>
