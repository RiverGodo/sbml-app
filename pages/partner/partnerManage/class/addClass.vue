<template>
	<view class="as">
		<view class="as_t">
			添加班级
		</view>
		<view class="as_m">
			请仔细核对，不要填错班级哦
		</view>
		<view class="as_input w_flex_center">
			<input type="text" placeholder="请输入班级名称" v-model="gradeAddName" />
			<view @click="pushAddList(gradeAddName)" class="as_input_b">添加选项</view>
		</view>
		<view class="as_c">
			<view class="as_c_l">
				<view class="as_c_l_t w_flex_center">
					快速选择
					<view class="as_c_l_r">
						<checkbox-group @change="handleSelectAll">
							<checkbox class="as_checkbox" value="cb">全选</checkbox>
						</checkbox-group>
					</view>
				</view>
				<scroll-view style="max-height: 500rpx;" scroll-y="true">
					<view class="as_c_l_m">
						<view v-for="(item,index) in gradeDefaultList" :key="index" @click="pushAddList(item)"
							class="as_c_l_m_s active">
							{{item}}
						</view>
					</view>
				</scroll-view>
			</view>
			<view class="as_c_l">
				<view class="as_c_l_t">
					新增选项
				</view>
				<view class="as_c_l_m">
					<view v-for="(item,index) in addList" :key="index" @click="deleteGradeName(item)"
						style="padding: 0 30rpx;width: auto;background: #FF6E2E;color: #ffffff;"
						class="as_c_l_m_s active">
						{{item}}
					</view>
				</view>
			</view>
		</view>
		<view @click="addGrade()" class="as_b">
			确认添加
		</view>
		<mix-loading v-if="isLoading" />
	</view>
</template>

<script>
	import common from '../../../../static/js/common';
	export default {
		data() {
			return {
				id: '',
				gradeDefaultList: [],
				addList: [],
				gradeAddName: ''
			}
		},
		onLoad(options) {
			this.init();
			this.id = options.id
		},
		methods: {
			async init() {
				const res = await this.$get('/school/defaultClasses')
				this.gradeDefaultList = res.data
			},
			async addGrade() {
				if (!this.addList.length) {
					common.showToast('请至少添加一个班级')
					return;
				}
				console.log(this.addList.toString());
				const res2 = await this.$post('/school/addClasses', {
					classList: JSON.stringify(this.addList),
					gradeId: this.id
				})
				common.showToast('添加成功')
				this.back()
			},
			pushAddList(item) {
				if (item) {
					this.addList.push(item)
					this.addList = [...new Set(this.addList)]
				} else {
					common.showToast('请输入班级名称')
				}
			},
			deleteGradeName(item) {
				this.addList.splice(this.addList.indexOf(item), 1);
			},
			handleSelectAll(event) {
				// console.log(event.detail.value.length);
				if (event.detail.value.length === 0) {
					this.gradeDefaultList.forEach(element => {
						this.addList.forEach((element2,index) => {
							if(element === element2){
								this.addList = this.addList.filter(item => item !== element)
							}
						})
					})
				} else {
					this.gradeDefaultList.forEach(element => {
						this.addList.push(element)
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.as {
		margin: 0 30rpx;
		padding-bottom: 27rpx;

		.as_checkbox {
			/deep/ .uni-checkbox-input {
				border-radius: 50%;
				color: #FF6E2E !important;
				border-color: #FF6E2E !important;
			}
		}

		.as_c {
			.as_c_l {
				padding-top: 40rpx;

				.as_c_l_t {
					font-size: 28rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					// line-height: 48rpx;
					margin-bottom: 40rpx;
					justify-content: space-between;
				}

				.as_c_l_m {
					display: flex;
					align-items: center;
					flex-wrap: wrap;

					.as_c_l_m_s {
						width: 140rpx;
						padding: 0 30rpx;
						height: 60rpx;
						background: #F3F3F3;
						border-radius: 30rpx;
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						font-weight: 400;
						color: #969696;
						line-height: 58rpx;
						text-align: center;
						margin: 0 16rpx;
						margin-bottom: 30rpx;
					}
				}
			}

		}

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
			padding-left: 34rpx;
			padding-right: 4rpx;
			font-size: 30rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			margin-bottom: 70rpx;
			height: 80rpx;

			input {
				height: 100%;
				width: 100%;
			}

			.as_input_b {
				width: 174rpx;
				min-width: 174rpx;
				height: 73rpx;
				background: #FF6E2E;
				border-radius: 37rpx;
				text-align: center;
				line-height: 73rpx;
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #FFFFFF;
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
		}
	}
</style>