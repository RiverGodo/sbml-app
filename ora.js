const client = require('scp2');
const ora = require('ora');
const chalk = require('chalk');
const spinner = ora(chalk.green('正在发布到生产服务器...'));
spinner.start();

client.scp('./unpackage/dist/build/h5/', { // 本地打包文件的位置
	'host': '112.74.50.34', // IP地址
	'port': '22', // 服务器端口
	'username': 'root', // 用户名
	'privateKey': require("fs").readFileSync('/Users/zlj/Desktop/sbml.pem'), // 密码
	'path': '/mnt/openresty/conf/h5' // 项目路径
}, err => {
	spinner.stop();
	if (!err) {
		console.log(chalk.green('神比孖良H5生产服务器部署完毕。'))
	} else {
		console.log('err', err)
	}
})