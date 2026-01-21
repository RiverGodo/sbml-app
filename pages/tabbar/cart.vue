<template>
	<view class="app">
		<!-- 缺省 -->
		<head-nav textContent="购物车" :isBackShow="false"></head-nav>
		<mescroll-uni height="90%" ref="mescrollRef" @init="mescrollInit" :top="0" @down="downCallback" :up="option"
			@emptyclick="jump" @up="loadList">
			<!-- 列表 -->
			<uni-swipe-action>
				<uni-swipe-action-item v-for="(item, index) in list" :key="item.id" :options="options"
					@click="remove($event,index)">
					<view class="item row">
						<text class="mix-icon icon-xuanzhong" :class="{active: item.checked}"
							@click.stop.prevent="checkRow(item)"></text>
						<view class="image-wrapper " @click="navTo('/pages/product/detail?id='+item.productId)">
							<image :src="item.sku?cdn + item.sku.image : cdn + item.product.thumb" mode="aspectFill">
							</image>
						</view>
						<view class="right column">
							<text class="title clamp">{{item.product.title}} </text>
							<text class="sku">{{item.sku && item.sku.name }}</text>
							<text class="price">¥{{item.sku? item.sku.price: item.product.price}}</text>
							<view class="number-box" @click.stop.prevent="stopPrevent">
								<mix-number-box :min="1" :max="item.sku? item.sku.stock: item.product.stock"
									:value="item.number"
									:isMax="item.number >= (item.sku? item.sku.stock: item.product.stock)"
									:isMin="item.number === 1" :index="index"
									@eventChange="onNumberChange"></mix-number-box>
							</view>
						</view>
					</view>
				</uni-swipe-action-item>
			</uni-swipe-action>
			<!-- 失效商品 -->
			<view v-if="invalidList.length > 0" class="invalid">
				<view class="invalid-header row"
					style=" height: 72rpx; padding: 0 24rpx 0 22rpx; font-size: 24rpx; color: #333; background-color: #f5f5f5; ">
					<text class="mix-icon icon-tishi"></text>
					<text class="fill">商品调整、库存不足等原因会导致商品失效</text>
					<view class="btn center" @click="clearInvalid">
						<text class="mix-icon icon-lajitong"></text>
						<text>清除</text>
					</view>
				</view>
				<view v-for="(item, index) in invalidList" :key="item.id" class="item row">
					<text class="mix-icon icon-xuanzhong"></text>
					<view class="image-wrapper ">
						<image :src="item.sku? cdn + item.sku.image : cdn + item.product.thumb" mode="aspectFill">
						</image>
					</view>
					<view class="right column">
						<text class="title clamp">{{item.product.title}}</text>
						<text class="sku">{{item.sku && item.sku.name }}</text>
						<view class="row">
							<text class="price fill">¥{{item.sku? item.sku.price: item.product.price}}</text>
							<view class="tag">{{item.invalid}}</view>
						</view>
					</view>
				</view>
			</view>
			<view class="bot-fill-view"></view>
			<!-- 底部栏 -->
		</mescroll-uni>
		<view v-if="(list.length > 0 || invalidList.length > 0)" class="bottom row">
			<text class="mix-icon icon-xuanzhong" :class="{active: allChecked}" @click="checkAll"></text>
			<text v-if="!allChecked" class="check-tip">全选</text>
			<view class="del-btn center" :class="{active: allChecked}" @click="showPopup('mixModal')">
				<text>清空</text>
			</view>
			<text class="price fill">￥{{ totalPrice | price(2) }}</text>
			<view class="btn center" @click="createOrder">
				<text>去结算{{ confirmNumber > 0 ? '(' + confirmNumber + ')' : '' }}</text>
			</view>
		</view>
		<!-- 加载 -->
		<mix-loading v-if="isLoading" :mask="true"></mix-loading>
		<!-- 确认对话框 -->
		<mix-modal ref="mixModal" title="删除提示" text="挑了这么久，真的要狠心清空吗" confirmText="清空" @onConfirm="clear"></mix-modal>
		<mix-tabbar ref="tabbars" index="2"></mix-tabbar>
	</view>
</template>

<script>
	import tabbarMixin from './mixin/tabbar'
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import mescrollEmpty from "@/uni_modules/mescroll-uni/components/mescroll-empty/mescroll-empty";

	export default {
		components: {
			mescrollEmpty
		},
		mixins: [tabbarMixin, MescrollMixin],
		data() {
			return {
				cdn: this.$cdn,
				options: [{
					text: '删除',
					style: {
						backgroundColor: '#ff536f'
					}
				}],
				option: {
					empty: {
						icon: "/static/images/empty/default.png",
						tip: "别忘了买点什么犒赏一下自己哦",
						btnText: "随便逛逛"
					},
					noMoreSize: 1,
					textNoMore: "",
				},
				list: [],
				invalidList: [],
				totalPrice: 0,
			}
		},
		onShow(){
			this.refresh();
		},
		computed: {
			allChecked() {
				return this.list.length > 0 && this.list.every(item => item.checked);
			},
			confirmNumber() {
				return this.list.filter(item => item.checked).length;
			},
		},
		methods: {
			refresh(){
				this.mescroll && this.mescroll.resetUpScroll(false)
			},
			jump() {
				uni.redirectTo({
					url: '/pages/tabbar/category'
				});
			},
			async loadList() {
				const res = await this.$get('/cart/list', {}, {}, () => {
					this.mescroll.endErr()
				});
				let list = res.data;
				this.list = list.filter(item => item.invalid === "");
				this.invalidList = list.filter(item => item.invalid !== "");
				this.mescroll.endSuccess(list.length); //结束加载状态
			},
			//去结算 创建订单
			createOrder() {
				const ids = this.list.filter(item => item.checked).map(item => item.id);
				if (ids.length === 0) {
					this.$util.msg('请选择结算商品');
					return;
				}
				this.navTo('/pages/order/createOrder?type=cart&ids=' + ids, {login: true});
			},
			//数量修改
			onNumberChange(e) {
				this.$util.debounce(async () => {
					const res = await this.$post('/cart/updateNumber', {
						id: this.list[e.index].id,
						number: e.number
					})
					this.list[e.index].number = e.number
					this.calcTotalPrice();
				}, 500)
			},
			//单选
			checkRow(item) {
				this.$set(item, "checked", !item.checked);
				this.calcTotalPrice();
			},
			//全选
			checkAll() {
				const allChecked = !this.allChecked;
				this.list.forEach(item => {
					// item.checked = allChecked;
					this.$set(item, "checked", allChecked);
				})
				this.calcTotalPrice();
			},
			//删除
			remove(e, index) {
				this.$util.throttle(async () => {
					const res = await this.$post('/cart/remove', {
						ids: [this.list[index].id]
					})
					this.$util.msg(res.msg);
					this.refresh();
					this.$store.dispatch('getCartCount'); //更新数量
				})
			},
			//清空失效
			clearInvalid() {
				this.$util.throttle(async () => {
					const res = await this.$post('/cart/remove', {
						ids: this.invalidList.map(item => item.id)
					})
					this.$util.msg(res.msg);
					this.refresh();
					this.$store.dispatch('getCartCount'); //更新数量
				})
			},
			//清空商品
			clear() {
				this.$util.throttle(async () => {
					const res = await this.$post('/cart/removeAll')
					this.refresh();
					this.$store.dispatch('getCartCount'); //更新数量
				})
			},
			//计算总价
			calcTotalPrice() {
				const checkedList = this.list.filter(item => item.checked);
				let total = 0;
				checkedList.forEach(item => {
					let price = item.sku ? item.sku.price : item.product.price;
					total += price * item.number
				})
				this.totalPrice = total;
			}
		}
	}
</script>

<style scoped lang="scss">
	.app {
		/deep/ .uni-swipe {
			padding: 24rpx 0;
		}
	}

	.item {
		width: 100%;
		padding-right: 30rpx;
		overflow: hidden;

		.icon-xuanzhong {
			padding: 60rpx 20rpx;
			font-size: 36rpx;
			color: #ddd;

			&.active {
				color: $base-color;
			}
		}

		.image-wrapper {
			flex-shrink: 0;
			width: 170rpx;
			height: 170rpx;
			margin-right: 20rpx;
			border-radius: 10rpx;
			overflow: hidden;

			image {
				width: 100%;
				height: 100%;
			}
		}

		.right {
			flex: 1;
			overflow: hidden;
		}

		.title {
			font-size: 30rpx;
			line-height: 42rpx;
		}

		.sku {
			min-height: 20rpx;
			margin: 20rpx 0 28rpx;
			font-size: 24rpx;
			color: #999;
		}

		.price {
			margin-bottom: 4rpx;
			font-size: 30rpx;
			color: #333;
		}

		.number-box {
			position: absolute;
			right: 0;
			bottom: 0;
			padding: 20rpx 30rpx 0;
		}

		/deep/ {
			.uni-numbox-minus,
			.uni-numbox-value,
			.uni-numbox-plus {
				height: 48rpx;
			}
		}
	}

	.invalid {

		.item {
			padding: 24rpx 24rpx 24rpx 0;
			opacity: 0.5;
		}

		.invalid-header {
			height: 72rpx;
			padding: 0 24rpx 0 22rpx;
			font-size: 24rpx;
			color: #333;
			background-color: #f5f5f5;
		}

		.icon-tishi {
			margin-right: 10rpx;
			font-size: 32rpx;
			color: $base-color;
		}

		.btn {
			padding: 8rpx 16rpx;
			font-size: 24rpx;
			color: #666;
		}

		.icon-lajitong {
			margin-right: 8rpx;
			font-size: 32rpx;
		}

		.tag {
			padding: 6rpx 18rpx;
			font-size: 24rpx;
			color: #fff;
			border-radius: 100rpx;
			background-color: #555;
		}
	}

	.bot-fill-view {
		width: 100%;
		height: 130rpx;
		box-sizing: content-box;
	}

	.bottom {
		position: fixed;
		left: 0;
		bottom: var(--window-bottom);
		z-index: 90;
		width: 100%;
		height: 100rpx;
		background-color: #fff;
		box-shadow: 0 -2rpx 10rpx 0 rgba(0, 0, 0, .06);
		box-sizing: content-box;
		padding-bottom: 120rpx;

		.icon-xuanzhong {
			margin-left: 20rpx;
			font-size: 48rpx;
			color: #ddd;
			position: relative;
			z-index: 10;
			background-color: #fff;
			border-radius: 100rpx;

			&.active {
				color: $base-color;
			}
		}

		.check-tip {
			position: absolute;
			left: 80rpx;
			font-size: 28rpx;
			color: #333;
		}

		.del-btn {
			width: 0rpx;
			height: 44rpx;
			padding-left: 14rpx;
			font-size: 28rpx;
			color: #fff;
			background-color: #C0C4CC;
			border-radius: 0 100rpx 100rpx 0;
			position: relative;
			left: -24rpx;
			transition: width .2s;

			&.active {
				width: 110rpx;
			}
		}

		.price {
			margin-right: 30rpx;
			font-size: 34rpx;
			color: $base-color;
			font-weight: 700;
			text-align: right;
		}

		.btn {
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