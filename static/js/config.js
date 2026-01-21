let config;
console.log(process.env.NODE_ENV);
if (process.env.NODE_ENV !== 'production') {
	//测试环境
	config = {
		prefix: "/api",
		socket: "ws://192.168.0.177:9555"
	}
	// #ifndef H5
	config = {
		prefix: "http://192.168.0.177:8000/api",
		socket: "ws://192.168.0.177:9555"
	}
	// #endif

} else {
	//正式环境
	config = {
		prefix: "/api",
		socket: "wss://mobile.shbml.cn"
	}
	// #ifndef H5
	config = {
		prefix: "https://mobile.shbml.cn/api",
		socket: "wss://mobile.shbml.cn"
	}
	// #endif
}
export default config;