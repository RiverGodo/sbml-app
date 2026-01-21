<template>
	<view class="as">
		<view class="as_t">
			添加学校
		</view>
		<view class="as_m">
			请仔细核对，不要写错学校名称哦
		</view>
		<view class="as_input">
			<input type="text" placeholder="请输入学校名称" v-model="schoolName" />
		</view>
		<view @click="selectorVisible1 = true" class="as_input">
			{{defaultRegion2}}
			<text class="iconfont">▽</text>
		</view>
		<view @click="handleAdd()" class="as_b">
			确认添加
		</view>
		<w-picker :visible.sync="selectorVisible1" mode="selector" @confirm="onConfirmType($event)" default-type="name"
		 :options="options2" ref="selector"></w-picker>
	</view>
</template>

<script>
	import common from '../../../../static/js/common'
	export default {
		data() {
			return {
				schoolName: '',
				area: '',
				selectorVisible1: false,
				options2: [{
					"label": "免押模式",
					"value": 1
				}, {
					"label": "押金模式",
					"value": 0
				}],
				mode:'',
				defaultRegion2: '请选择押金模式',
			}
		},
		onLoad(options) {
			if (options.area) {
				this.area = options.area
			}
		},
		methods: {
			onConfirmType(event){
				this.mode = event.value
				this.defaultRegion2 = event.result
			},
			async handleAdd() {
				if (!this.schoolName) {
					common.showToast('请输入学校名称')
					return;
				}
				if (this.mode === '') {
					common.showToast('请选择押金模式')
					return;
				}
				const res = await this.$post('/school/addSchoolAndMode', {
					area: this.area,
					name: this.schoolName,
					mode: this.mode*1 
				})
				common.showToast('添加成功')
				this.back();
			}
		}
	}
</script>

<style lang="scss" scoped>
	.as {
		margin: 0 30rpx;

		.as_t {
			padding-top: 72rpx;
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			margin-bottom: 22rpx;
		}

		.as_m {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			margin-bottom: 58rpx;
		}

		.as_input {
			background: #FFFFFF;
			border: 1px solid #E2E2E2;
			border-radius: 40rpx;
			padding: 0 34rpx;
			font-size: 30rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			margin-bottom: 40rpx;
			height: 80rpx;
			line-height: 75rpx;
			display: flex;
			align-items: center;

			input {
				height: 100%;
			}

			.iconfont {
				color: #000000;
				font-size: 13rpx;
				margin-left: auto;
				display: block;
			}
		}

		.as_b {
			// width: 690rpx;
			height: 80rpx;
			background: #FF6E2E;
			border-radius: 40rpx;
			text-align: center;
			line-height: 80rpx;
			font-size: 30rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #FFFFFF;
			margin-top: 86rpx;
		}
	}
</style>