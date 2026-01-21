<template>
	<view class="ar">
		<view class="ar_o">
			<view class="ar_t1">
				添加老师
			</view>
			<view class="ar_t2">
				请仔细核对，不要选错裁判哦
			</view>
		</view>
		<view class="ar_s">
			<view class="ar_s_t">
				选择学校
			</view>
			<view @click="schoolVisible = true" class="ar_s_m">
				{{selectSchool ? selectSchool : '请选择学校'}}
				<text>▼</text>
			</view>
		</view>
		<view v-if="selectSchool" class="ar_t">
			<view class="ar_t_t w_flex_center">
				<view class="ar_t_t_l">选择老师</view>
			</view>
			<view v-if="teacherList.length" class="ar_t_m">
				<view v-for="(item,index) of teacherList" :key="index" @click="handleAddReferee(item)" :class="checkClass(item)">
					{{item.name}}
				</view>
			</view>
			<view v-else class="ar_t_m">
				此学校暂无老师
			</view>
		</view>
		<view class="ar_f">
			<view class="ar_f_t">
				已选择裁判
			</view>
			<view v-for="(value,key,index) in selectTeacherList" :key="key" class="ar_f_s">
				{{key}} : <text v-for="(item2,index2) of value" :key="index2">{{item2.name}},</text>
			</view>
		</view>
		<button @click="handleSaveReferee" class="ar_b">
			确 认
		</button>
		<w-picker :visible.sync="schoolVisible" mode="selector" :defaultProps="schoolProps"
			@confirm="onConfirmSchool($event)" :value="schoolRegion" default-type="name" :options="schoolOptions"
			ref="selector"></w-picker>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				schoolVisible: false,
				schoolProps: {
					label: 'name',
					value: 'id',
					children: "children"
				},
				schoolRegion: '',
				schoolOptions: [],
				selectSchool: '',
				selectSchoolId: '',
				teacherList: [],
				selectTeacherList: {},
				ischeck:false
			}
		},
		onLoad(options) {
			this.init(options.area)
		},
		onShow() {
			if(uni.getStorageSync('refereeList')){
				this.selectTeacherList = JSON.parse(uni.getStorageSync('refereeList'))
			}
		},
		methods: {
			checkClass(item){
				let className = 'ar_t_m_s'
				if(this.selectTeacherList[this.selectSchool] && this.selectTeacherList[this.selectSchool].length){
					this.selectTeacherList[this.selectSchool].forEach((element) => {
						if(element.id === item.id){
							className = 'ar_t_m_s active'
						}
					})
				}
				return className
			},
			async init(area) {
				const res = await this.$get('/school/school', {
					area: area
				})
				this.schoolOptions = res.data
			},
			handleAddReferee(item) {
				if (this.selectTeacherList[this.selectSchool]) {
					let forindex = -1
					this.selectTeacherList[this.selectSchool].forEach((element,index) => {
						if(item.id === element.id){
							// console.log(item.id,element.id);
							forindex = index
						}
					})
					if(forindex === -1){
						this.selectTeacherList[this.selectSchool].push(item)
					}else{
						this.selectTeacherList[this.selectSchool].splice(forindex,1)
						if(this.selectTeacherList[this.selectSchool].length === 0){
							delete this.selectTeacherList[this.selectSchool]
						}
					}
				} else {
					this.selectTeacherList[this.selectSchool] = [item]
				}
				this.$forceUpdate()
				// console.log(this.selectTeacherList);
			},
			handleSelectAll() {

			},
			async onConfirmSchool(event) {
				this.selectSchool = event.result
				this.selectSchoolId = event.value
				this.teacherList = []
				const res2 = await this.$get('/partner/myTeachers', {
					schoolId: event.value
				})
				res2.data.records.forEach((element, index) => {
					if (element.reviewStatus === 1 && !element.isDel) {
						this.teacherList.push(element)
					}
				})
			},
			handleSaveReferee(){
				uni.setStorageSync('refereeList',JSON.stringify(this.selectTeacherList))
				this.back();
			}
		}
	}
</script>

<style lang="scss" scoped>
	.ar_b {
		width: 690rpx;
		height: 80rpx;
		background: #FF6E2E;
		border-radius: 40rpx;
		font-size: 30rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		line-height: 80rpx;
		text-align: center;
		// position: fixed;
		// bottom: 30rpx;
		// left: 0;
		// right: 0;
		// margin: auto;
		margin-top: 40rpx;
	}

	.ar_f {
		margin-top: 70rpx;

		.ar_f_t {
			font-size: 28rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			// line-height: 48rpx;
			margin-bottom: 20rpx;
		}

		.ar_f_s {
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #000000;
			line-height: 60rpx;
		}
	}

	.ar_t_m {
		display: flex;
		align-items: center;
		flex-wrap: wrap;

		.ar_t_m_s {
			width: 140rpx;
			height: 60rpx;
			background: #F3F3F3;
			border-radius: 30rpx;
			font-size: 26rpx;
			font-family: Source Han Sans CN;
			font-weight: 400;
			color: #969696;
			line-height: 60rpx;
			text-align: center;
			margin: 0 18rpx;
			margin-bottom: 30rpx;
		}

		.active {
			background: #FF6E2E;
			color: #FFFFFF;
		}
	}

	.as_checkbox {
		/deep/ .uni-checkbox-input {
			border-radius: 50%;
			color: #FF6E2E !important;
			border-color: #FF6E2E !important;
		}
	}

	.ar {
		padding: 0 30rpx;
		padding-top: 100rpx;

		.ar_t {
			margin-top: 50rpx;

			.ar_t_t {
				justify-content: space-between;
				margin-bottom: 30rpx;

				.ar_t_t_l {
					font-size: 28rpx;
					font-family: Source Han Sans CN;
					font-weight: bold;
					color: #000000;
					// line-height: 48rpx;
				}

				.ar_t_t_r {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;
					// line-height: 48rpx;
				}
			}
		}

		.ar_s {
			.ar_s_t {
				font-size: 28rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				line-height: 48rpx;
				margin-bottom: 25rpx;
			}

			.ar_s_m {
				width: 690rpx;
				height: 80rpx;
				background: #FFFFFF;
				border: 1px solid #E2E2E2;
				border-radius: 40rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-size: 30rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				// line-height: 48rpx;
				padding: 0 35rpx;

				text {
					font-size: 1rpx;
					color: #000000;
					transform: scale(0.5);
				}
			}
		}

		.ar_o {
			margin-bottom: 85rpx;

			.ar_t1 {
				font-size: 36rpx;
				font-family: Source Han Sans CN;
				font-weight: bold;
				color: #000000;
				margin-bottom: 22rpx;
			}

			.ar_t2 {
				font-size: 26rpx;
				font-family: Source Han Sans CN;
				font-weight: 400;
				color: #969696;
				line-height: 24rpx;
			}
		}
	}
</style>