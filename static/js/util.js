let _debounceTimeout = null,
	_throttleRunning = false
import config from "./config.js"

/**
 * 防抖
 * @param {Function} 执行函数
 * @param {Number} delay 延时ms   
 */
export const debounce = (fn, delay = 500) => {
	clearTimeout(_debounceTimeout);
	_debounceTimeout = setTimeout(() => {
		fn();
	}, delay);
}
/**
 * 节流
 * @param {Function} 执行函数
 * @param {Number} delay 延时ms  
 */
export const throttle = (fn, delay = 500) => {
	if (_throttleRunning) {
		return;
	}
	_throttleRunning = true;
	fn();
	setTimeout(() => {
		_throttleRunning = false;
	}, delay);
}

//蓝牙协议16进制转10进制解析
export const btOx = (eigenvalue) => {
	let numbers = eigenvalue.slice(4, 8)
	return parseInt(numbers, 16)
}
/**
 * toast
 */
export const msg = (title = '', param = {}) => {
	if (!title) return;
	uni.showToast({
		title,
		duration: param.duration || 1500,
		mask: param.mask || false,
		icon: param.icon || 'none'
	});
}
/**
 * 检查登录
 * @return {Boolean}
 */
export const isLogin = (options = {}) => {
	const token = uni.getStorageSync('token');
	if (token) {
		return true;
	}
	if (options.nav !== false) {
		uni.navigateTo({
			url: '/pages/auth/login'
		})
	}
	return false;
}
/**
 * 获取页面栈
 * @param {Number} preIndex为1时获取上一页
 * @return {Object}
 */
export const prePage = (preIndex = 1) => {
	const pages = getCurrentPages();
	const prePage = pages[pages.length - (preIndex + 1)];

	return prePage.$vm;
}
/**
 * 格式化时间戳 Y-m-d H:i:s
 * @param {String} format Y-m-d H:i:s
 * @param {Number} timestamp 时间戳   
 * @return {String}
 */
export const date = (format, timeStamp) => {
	if ('' + timeStamp.length <= 10) {
		timeStamp = +timeStamp * 1000;
	} else {
		timeStamp = +timeStamp;
	}
	let _date = new Date(timeStamp),
		Y = _date.getFullYear(),
		m = _date.getMonth() + 1,
		d = _date.getDate(),
		H = _date.getHours(),
		i = _date.getMinutes(),
		s = _date.getSeconds();

	m = m < 10 ? '0' + m : m;
	d = d < 10 ? '0' + d : d;
	H = H < 10 ? '0' + H : H;
	i = i < 10 ? '0' + i : i;
	s = s < 10 ? '0' + s : s;

	return format.replace(/[YmdHis]/g, key => {
		return {
			Y,
			m,
			d,
			H,
			i,
			s
		} [key];
	});
}

//二维数组去重
export const getUnique = array => {
	let obj = {}
	return array.filter((item, index) => {
		let newItem = item + JSON.stringify(item)
		return obj.hasOwnProperty(newItem) ? false : obj[newItem] = true
	})
}

export const isEmpty = (str) => {
	if (str === undefined || str === null || str === "" || str === "null" || str === "undefined") return true;
	if ((str + "").trim() === "") return true;
	return false;
}

// 截取路由参数
export const getLocationParams = (urls, keyWords) => {
	// 提取路由值（字符串）
	let href = urls;
	// 从占位符开始截取路由（不包括占位符）
	let query = href.substring(href.indexOf("?") + 1);
	// 根据 & 切割字符串
	let vars = query.split("&");
	for (let i = 0; i < vars.length; i++) {
		let pair = vars[i].split("=");
		// 根据指定的参数名去筛选参数值
		if (pair[0] == keyWords) {
			return pair[1];
		}
	}
	return "";
}
// 传递10进制数字转换为16进制数据位
export const formateCode = (codeLength, numberString) => {
	let returnCode = ''
	let numbers = numberString
	returnCode = numbers.toString(16)
	if (returnCode.length % 2 != 0) {
		returnCode = '0' + returnCode
	}
	let result = "";
	for (let i = 0; i < returnCode.length; i++) {
		result += returnCode[i];
		if (i % 2 === 1) result += ',';
	}
	result = result.substring(0, result.length - 1);
	let pp = ''
	if(result.split(',').length < codeLength){
		for (let q = 0; q < codeLength - result.split(',').length; q++) {
			pp = '00,' + pp
		}
	}
	result = pp + result
	let returnResult = ''
	for (let p = 0; p < codeLength; p++) {
		returnResult += '0x' + result.split(',')[p] + ','
	}
	returnResult = returnResult.substring(0, returnResult.length - 1);
	return returnResult.toUpperCase()
}
// 传递16进制转换为16进制数据位
export const formateCode16 = (bufferCode) => {
	let result = "";
	for (let i = 0; i < bufferCode.length; i++) {
		result = result + bufferCode[i];
		if (i % 2 === 1){
			 result = result + ',';
		}
	}
	result = result.substring(0, result.length - 1);
	let returnResult = ''
	for (let p = 0; p < result.split(',').length; p++) {
		returnResult += '0x' + result.split(',')[p] + ','
	}
	returnResult = returnResult.substring(0, returnResult.length - 1);
	return returnResult.toUpperCase()
}
// 判断类型集合
export const checkStr = (str, type) => {
	switch (type) {
		case 'mobile': //手机号码
			return /^1[3|4|5|6|7|8|9][0-9]{9}$/.test(str);
		case 'tel': //座机
			return /^(0\d{2,3}-\d{7,8})(-\d{1,4})?$/.test(str);
		case 'card': //身份证
			return /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(str);
		case 'mobileCode': //6位数字验证码
			return /^[0-9]{6}$/.test(str)
		case 'pwd': //密码以字母开头，长度在6~18之间，只能包含字母、数字和下划线
			return /^([a-zA-Z0-9_]){6,18}$/.test(str)
		case 'payPwd': //支付密码 6位纯数字
			return /^[0-9]{6}$/.test(str)
		case 'postal': //邮政编码
			return /[1-9]\d{5}(?!\d)/.test(str);
		case 'QQ': //QQ号
			return /^[1-9][0-9]{4,9}$/.test(str);
		case 'email': //邮箱
			return /^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$/.test(str);
		case 'money': //金额(小数点2位)
			return /^\d*(?:\.\d{0,2})?$/.test(str);
		case 'URL': //网址
			return /(http|ftp|https):\/\/[\w\-_]+(\.[\w\-_]+)+([\w\-\.,@?^=%&:/~\+#]*[\w\-\@?^=%&/~\+#])?/.test(
				str)
		case 'IP': //IP
			return /((?:(?:25[0-5]|2[0-4]\\d|[01]?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d?\\d))/.test(str);
		case 'date': //日期时间
			return /^(\d{4})\-(\d{2})\-(\d{2}) (\d{2})(?:\:\d{2}|:(\d{2}):(\d{2}))$/.test(str) ||
				/^(\d{4})\-(\d{2})\-(\d{2})$/
				.test(str)
		case 'number': //数字
			return /^[0-9]$/.test(str);
		case 'english': //英文
			return /^[a-zA-Z]+$/.test(str);
		case 'chinese': //中文
			return /^[\\u4E00-\\u9FA5]+$/.test(str);
		case 'lower': //小写
			return /^[a-z]+$/.test(str);
		case 'upper': //大写
			return /^[A-Z]+$/.test(str);
		case 'HTML': //HTML标记
			return /<("[^"]*"|'[^']*'|[^'">])*>/.test(str);
		default:
			return true;
	}
}