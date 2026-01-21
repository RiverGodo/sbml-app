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
			<rating-item 
				v-for="(item, index) in list" 
				:key="index"
				:item="item"
			></rating-item>
		</mescroll-uni>
	</view>
</template>

<script>
	import ratingItem from './components/rating-item'
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";

	export default {
		components: {
			ratingItem
		},
		mixins: [MescrollMixin], 
		data() {
			return {
				navs: [{name: '最新'}, {name: '好评'}, {name: '中评'}, {name: '差评'}, {name: '有图'}],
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
				navCounts: [], //数量
				list: [],
			}
		},
		onLoad(options) {
			this.id = options.id;
			this.loadCount();
		},
		methods: {
			async loadData(e){
				let param = {
					productId: this.id,
					currentPage: e.num,
					pageSize: e.size,
					type: this.navCurrent
				}
				const res = await this.$get('/rating/get', param, {}, () => {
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
			async loadCount(){
				const res = await this.$get('/rating/count', {
					id: this.id
				})
				this.navCounts = res.data;
			},
			//tab切换
			onNavBarChange(current){
				if(this.navCurrent === current){
					return;
				}
				this.navCurrent = current;
				this.isLoading = true;
				this.mescroll && this.mescroll.resetUpScroll(false)
			}
		}
	}
</script>

<style scoped lang="scss">
	.app{
		padding: 0 30rpx;
		
		/deep/ {
			.mescroll-body-content{
				padding-top: 10rpx;
			}
		}
	}
</style>
