<template>
	<view class="ud">
		<view class="ud_t">
			用户数据提交
		</view>
		<view class="ud_m">
			<view class="ud_m_s">
				<view class="ud_m_s_l">
					<text>*</text>
					地区
				</view>
				<view v-if="defaultArea" class="ud_m_s_r">
					{{regionStr}}
				</view>
				<view v-else @click="visible = true" class="ud_m_s_r">
					{{regionStr}}<text class="iconfont">&#xe601;</text>
				</view>
			</view>
			<view class="ud_m_s">
				<view class="ud_m_s_l">
					<text>*</text>
					学校
				</view>
				<view v-if="defaultSchool" class="ud_m_s_r">
					{{schoolStr}}
				</view>
				<view v-else @click="selectSchool()" class="ud_m_s_r">
					{{schoolStr}}<text class="iconfont">&#xe601;</text>
				</view>
			</view>
			<view class="ud_m_s">
				<view class="ud_m_s_l">
					<text>*</text>
					年级
				</view>
				<view @click="selectGrade()" class="ud_m_s_r">
					{{gradeStr}}<text class="iconfont">&#xe601;</text>
				</view>
			</view>
			<view class="ud_m_s">
				<view class="ud_m_s_l">
					<text>*</text>
					班级
				</view>
				<view @click="selectClass()" class="ud_m_s_r">
					{{classStr}}<text class="iconfont">&#xe601;</text>
				</view>
			</view>
			<view class="ud_m_s">
				<view class="ud_m_s_l">
					<text>*</text>
					姓名
				</view>
				<view class="ud_m_s_r">
					<input placeholder-class="holder" type="text" placeholder="请输入姓名" v-model="name" />
				</view>
			</view>
			<!-- 			<view class="ud_m_s">
				<view class="ud_m_s_l">
					<text>*</text>
					类型 
				</view>
				<view v-if="type == 0" class="ud_m_s_r">
					计数训练
				</view>
				<view v-if="type == 1" class="ud_m_s_r">
					计时训练
				</view>
				<view v-if="type == 2" class="ud_m_s_r">
					自由训练
				</view>
			</view>
			<view class="ud_m_s">
				<view class="ud_m_s_l">
					<text>*</text>
					个数
				</view>
				<view class="ud_m_s_r">
					{{num}}
				</view>
			</view>
			<view class="ud_m_s">
				<view class="ud_m_s_l">
					<text>*</text>
					时间
				</view>
				<view class="ud_m_s_r">
					{{formatTime(seconds)}}
				</view>
			</view> -->
		</view>
		<view @click="handleUp()" class="ud_b">
			提 交
		</view>
		<w-picker :visible.sync="visible" mode="region" :value="defaultRegion" default-type="value" :hide-area="false"
			@confirm="regionPicker($event)" ref="region"></w-picker>
		<w-picker :visible.sync="schoolVisible" :default-props="defaultProps" mode="selector"
			@confirm="onConfirmSchool($event)" default-type="name" :options="schoolOptions" ref="selector">
		</w-picker>
		<w-picker :visible.sync="gradeVisible" :default-props="defaultProps" mode="selector"
			@confirm="onConfirmGrade($event)" default-type="name" :options="gradeOptions" ref="selector">
		</w-picker>
		<w-picker :visible.sync="classVisible" :default-props="defaultProps" mode="selector"
			@confirm="onConfirmClass($event)" default-type="name" :options="classOptions" ref="selector">
		</w-picker>
	</view>
</template>

<script>
	import common from '@/static/js/common.js';
	import {
		mapState
	} from 'vuex'
	export default {
		data() {
			return {
				// num:0,
				// seconds:0,
				// type:'',
				defaultRegion: [], //省市区默认选择
				visible: false, //省市区选择展示状态
				regionStr: '请选择省/市/区', //省市区选择展示名称
				regionList: [], //省市区选择列表
				schoolStr: '请选择学校',
				schoolVisible: false,
				schoolOptions: [],
				defaultProps: {
					"label": "name",
					"value": "id"
				},
				schoolId: '',
				gradeStr: '请选择年级',
				gradeVisible: false,
				gradeOptions: [],
				gradeId: '',
				classStr: '请选择班级',
				classVisible: false,
				classOptions: [],
				name: '',
				jumpType: 0,
				linkUuid: '',
				grade: {},
				defaultSchool: '',
				defaultArea: ''
			}
		},
		computed: {
			...mapState(['device'])
		},
		onLoad(options) {
			console.log(options);
			if (options.area && options.school) {
				this.checkUserInfo(options)
			} else {
				this.getUploadData(this.device)
			}
			this.jumpType = options.type
			this.linkUuid = options.linkUuid
			if (options.type === 'receipt') {
				//太阳码进入页面
				uni.hideHomeButton()
			}
		},
		methods: {
			async checkUserInfo(options) {
				let prams = {}
				if (options.school && options.area) {
					prams.logint = 'upload'
					prams.school = options.school
					prams.area = options.area
				}
				if(options.type && options.type === 'receipt'){
					const res5 = await this.$get('/rope-device/searchUnbindOrder', prams)
					if (res5.data) {
						const res6 = await this.$get('/rope-device/searchUnbindOrderStudentMsg', prams)
						if(res6.data){
							uni.reLaunch({
								url: "/pages/download/app"
							})
						}else{
							this.defaultArea = options.area
							this.regionStr = options.area
							this.defaultSchool = options.school
							this.schoolStr = options.school
							this.getSchoolId()
						}
					}else{
						uni.reLaunch({
							url: "/pages/download/app"
						})
					}
				}
				if(!options.type || options.type !== 'receipt'){
					const res5 = await this.$get('/rope-device/searchUnbindOrder', prams)
					if (res5.data) {
						uni.reLaunch({
							url: "/pages/download/app"
						})
					}else{
						this.defaultArea = options.area
						this.regionStr = options.area
						this.defaultSchool = options.school
						this.schoolStr = options.school
						this.getSchoolId()
					}
				}
			},
			regionPicker(event) {
				this.regionStr = event.result
				this.regionList = event.value
				this.schoolStr = '请选择学校'
				this.schoolId = ''
				this.gradeStr = '请选择年级'
				this.gradeId = ''
				this.classStr = '请选择班级'
			},
			async handleUp() {
				if (this.regionStr == '请选择省/市/区') {
					common.showToast('请先选择省/市/区');
					return false;
				}
				if (this.schoolStr == '请选择学校') {
					common.showToast('请先选择学校');
					return false;
				}
				if (this.gradeStr == '请选择年级') {
					common.showToast('请先选择年级');
					return false;
				}
				if (this.classStr == '请选择班级') {
					common.showToast('请选择班级');
					return false;
				}
				if (!this.name) {
					common.showToast('请填写姓名');
					return false;
				}
				console.log(this.jumpType);
				// console.log(this.jumpType === 'receipt');
				let urlstring = ''
				if (this.jumpType === 'receipt') {
					urlstring = '/rope-device-data/setArea'
				} else if (!this.linkUuid) {
					urlstring = '/rope-device-data/setFreeArea'
				} else {
					urlstring = '/rope-device-data/changeArea'
				}
				console.log(urlstring);
				const res4 = await this.$post(urlstring, {
					area: this.regionStr,
					classes: this.classStr,
					grade: this.gradeStr,
					name: this.name,
					school: this.schoolStr,
					uuid: this.linkUuid
				})
				console.log(res4);
				common.showToast('设置成功');
				if (this.jumpType === 'receipt') {
					uni.reLaunch({
						url: "/pages/download/app"
					})
				} else if (this.jumpType === 'btLink') {
					// #ifdef MP-WEIXIN
					uni.reLaunch({
						url: "/pages/download/app"
					})
					return;
					// #endif
					uni.redirectTo({
						url: '/pages/btLink/btLink?back=1'
					})
				} else {
					if (!this.linkUuid) {
						uni.reLaunch({
							url: "/pages/download/app"
						})
					} else {
						this.back();
					}
				}
			},
			async selectSchool() {
				if (this.regionStr == '请选择省/市/区') {
					common.showToast('请先选择省/市/区');
					return false;
				}
				const res = await this.$get('/school/school', {
					area: this.regionStr
				})
				if (res.data.length) {
					this.schoolOptions = res.data
					this.schoolVisible = true
				} else {
					common.showToast('此地区暂无学校');
				}
			},
			async selectGrade() {
				if (this.regionStr == '请选择省/市/区') {
					common.showToast('请先选择省/市/区');
					return false;
				}
				if (this.schoolStr == '请选择学校') {
					common.showToast('请先选择学校');
					return false;
				}
				const res2 = await this.$get('/school/grade', {
					id: this.schoolId
				})
				if (res2.data.length) {
					this.gradeOptions = res2.data
					this.gradeVisible = true
				} else {
					common.showToast('此学校暂无年级');
				}
			},
			async selectClass() {
				if (this.regionStr == '请选择省/市/区') {
					common.showToast('请先选择省/市/区');
					return false;
				}
				if (this.schoolStr == '请选择学校') {
					common.showToast('请先选择学校');
					return false;
				}
				if (!this.gradeId) {
					common.showToast('请先选择年级');
					return false;
				}
				const clsList = this.grade.classList;
				let result = [];
				clsList.forEach((item, index) => {
					result.push({
						name: item,
						id: index
					})
				})

				if (result.length === 0) {
					common.showToast('此学校暂无班级');
				} else {
					this.classOptions = result;
					this.classVisible = true;
				}
			},
			onConfirmSchool(event) {
				this.schoolStr = event.result
				this.schoolId = event.value
				this.gradeStr = '请选择年级'
				this.gradeId = ''
				this.classStr = '请选择班级'
			},
			onConfirmGrade(event) {
				this.gradeStr = event.result
				this.gradeId = event.value
				this.grade = event.obj
				this.classStr = '请选择班级'
			},
			onConfirmClass(event) {
				this.classStr = event.result
			},
			async getUploadData(e) {
				if(e.uuid){
					const res2 = await this.$get('/rope-device/searchRopeDataMsg', {
						uuid: e.uuid
					})
					// console.log(res2, '的顶顶顶顶顶');
					// this.roupeData = res2.data
					this.regionStr = res2.data.area ? res2.data.area : '请选择省/市/区'
					// if (res2.data.school) {
					this.schoolStr = res2.data.school ? res2.data.school : '请选择学校'
					this.gradeStr = res2.data.grade ? res2.data.grade : '请选择年级'
					this.classStr = res2.data.classes ? res2.data.classes : '请选择班级'
					// }
					this.name = res2.data.name
					
					await this.getSchoolId()
					await this.getGradeId()
				}
			},
			async getGradeId() {
				const res3 = await this.$get('/school/grade', {
					id: this.schoolId
				})
				res3.data.forEach(d => {
					if (d.name === this.gradeStr) {
						this.gradeId = d.id;
						this.grade = d;
					}
				})
			},
			async getSchoolId() {
				const res = await this.$get('/school/school', {
					area: this.regionStr,
				})
				res.data.forEach(d => {
					if (d.name === this.schoolStr) {
						this.schoolId = d.id;
						if (d.mode === 1) {
							this.defaultArea = this.regionStr
							this.defaultSchool = d.name
						}
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.ud_b {
		background: #FF712D;
		border-radius: 40rpx;
		font-size: 28rpx;
		font-family: Source Han Sans CN;
		font-weight: bold;
		color: #FFFFFF;
		// line-height: 43rpx;
		text-align: center;
		padding: 26rpx 0;
		position: fixed;
		bottom: 20rpx;
		width: 690rpx;
	}

	.ud {
		margin: 0 30rpx;

		.ud_t {
			font-size: 36rpx;
			font-family: Source Han Sans CN;
			font-weight: bold;
			color: #000000;
			margin-bottom: 47rpx;
		}

		.ud_m {
			.ud_m_s {
				display: flex;
				align-items: center;
				justify-content: space-between;
				border: 1px solid #EEEEEE;
				border-radius: 20rpx;
				padding: 30rpx 20rpx;
				margin-bottom: 40rpx;

				.ud_m_s_l {
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;

					text {
						color: #FC5C39;
					}
				}

				.ud_m_s_r {
					text-align: right;
					font-size: 26rpx;
					font-family: Source Han Sans CN;
					font-weight: 400;
					color: #000000;

					.holder {
						font-size: 26rpx;
						font-family: Source Han Sans CN;
						font-weight: 400;
						color: #969696;
					}

					input {
						font-size: 26rpx;
						font-weight: 400;
					}

					// line-height: 34rpx;
				}
			}
		}
	}
</style>