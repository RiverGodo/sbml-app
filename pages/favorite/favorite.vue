<template>
	<view class="app">
		<mescroll-uni
			ref="mescrollRef" 
			@init="mescrollInit" 
			:top="0" 
			@down="downCallback" 
			:up="upOption" 
			@up="loadDataList"
		>
			<product-list ref="productList" loadType="refresh" :list="dataList" @refresh="refresh" listType="column"></product-list>
			
		</mescroll-uni>
		
		<mix-loading v-if="isLoading"></mix-loading>
	</view>
</template>

<script>
	import productList from '@/pages/product/components/product-list'
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	export default {
		components: {
			productList
		},
		mixins: [MescrollMixin], 
		data() {
			return {
				dataList: [],
				upOption: {
					page: {
						size: 6
					},
					noMoreSize: 1,
					textNoMore: "我也是有底线的~",
					empty: {
						icon: '/static/images/empty/default.png'
					},
				},
			}
		},
		onShow(){
			this.refresh();
		},
		methods: {
			refresh(){
				this.mescroll && this.mescroll.resetUpScroll(false)
			},
			//加载热门推荐列表
			async loadDataList(e){
				const res = await this.$get('/favorite/list', {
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
				console.log(this.dataList);
				this.mescroll.endBySize(curPageLen, totalSize);
			},
		}
	}
</script>

<style>
	page{
		background-color: #f8f8f8;
	}
</style>
<style scoped lang="scss">
	.app{
		padding-top: 20rpx;
		padding-bottom: 20rpx;
	}
</style>